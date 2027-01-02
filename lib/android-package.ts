import "server-only";
import { constants } from "node:fs";
import { open } from "node:fs/promises";
import { resolve } from "node:path";

export const androidFilename = "Hallo-Inge-Android.apk";

// Only the verified release is staged here. Do not follow links or serve
// a missing/partially transferred file as an installable Android package.
export async function getAndroidPackage() {
  const directory = process.env.HALLO_INGE_ANDROID_DIR;
  if (!directory) return null;
  const path = resolve(directory, androidFilename);
  const file = await open(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK).catch(() => null);
  if (!file) return null;
  try {
    const stat = await file.stat();
    const { size, mtimeMs } = stat;
    if (size < 22 || !stat.isFile()) return null;
    // The release builder emits a ZIP archive without a trailing comment.
    const zip = Buffer.alloc(4);
    await file.read(zip, 0, 4, 0);
    if (zip.readUInt32LE(0) !== 0x04034b50) return null;
    const end = Buffer.alloc(22);
    await file.read(end, 0, end.length, size - end.length);
    if (end.readUInt32LE(0) !== 0x06054b50) return null;
    // A previous download volume may still contain the offline-only APK.
    // Require the screen-sharing bridge in the signed release's ZIP directory.
    const length = end.readUInt32LE(12);
    const offset = end.readUInt32LE(16);
    if (offset + length !== size - end.length || length > 1024 * 1024) return null;
    const directory = Buffer.alloc(length);
    await file.read(directory, 0, length, offset);
    if (!directory.includes("assets/share.js") || !directory.includes("assets/www/icon-192.png")) return null;
    return { path, size, mtime: mtimeMs };
  } catch {
    return null;
  } finally {
    await file.close();
  }
}

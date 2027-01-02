import { createHash } from "node:crypto";
import { constants, createReadStream } from "node:fs";
import { chmod, copyFile, lstat, mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const usb = "Hallo-Inge-Universal-Dell-7320.img.gz";
const apk = "Hallo-Inge-Android.apk";
const usbRoot = process.env.HALLO_INGE_USB_DIR;
const androidRoot = process.env.HALLO_INGE_ANDROID_DIR;
if (!usbRoot || !androidRoot || process.env.HALLO_INGE_USB_SETUP !== "legacy") {
  throw Error("Set the verified legacy USB and signed Android release directories");
}
// Pin the original, unbooted image. No personal installer may be published.
const usbDigest = "028310b4b374672ad31ae08fb0bb9fdca3b5d832648b6f9bded1606323108c19";
const manifest = await readFile(join(androidRoot, "SHA256SUMS"), "utf8");
const apkDigest = manifest.match(/^([a-f0-9]{64})\s+\*?Hallo-Inge-Android\.apk$/m)?.[1];
if (!apkDigest) throw Error("Missing APK checksum");
await mkdir("output", { recursive: true });
const out = await mkdtemp(resolve("output/halloinge-downloads-"));
const sums = [];
for (const [dir, name, digest] of [[usbRoot, usb, usbDigest], [androidRoot, apk, apkDigest]]) {
  const src = resolve(dir, name);
  const target = join(out, name);
  if (!(await lstat(src)).isFile()) throw Error("Invalid source " + name);
  if (process.platform === "darwin") await promisify(execFile)("/bin/cp", ["-c", src, target]);
  else await copyFile(src, target, constants.COPYFILE_FICLONE | constants.COPYFILE_EXCL);
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(target)) hash.update(chunk);
  if (hash.digest("hex") !== digest) throw Error("Checksum mismatch for " + name);
  await chmod(target, 0o644);
  sums.push(digest + "  " + name);
}
await writeFile(join(out, "SHA256SUMS"), sums.join("\n") + "\n", { flag: "wx" });
await chmod(out, 0o755);
console.log(out);

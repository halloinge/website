import "server-only";
import { lstat } from "node:fs/promises";
import { resolve } from "node:path";

// Only serve the unpersonalised USB image. Never derive paths from the request.
export const usbFilename = "Hallo-Inge-Universal-Dell-7320.img.gz";

export async function getUsbImage() {
  const directory = process.env.HALLO_INGE_USB_DIR;
  if (!directory) return null;

  const path = resolve(directory, usbFilename);
  const file = await lstat(path).catch(() => null);
  const legacy = process.env.HALLO_INGE_USB_SETUP === "legacy";
  if (!file?.isFile() || !file.size || (legacy && file.size !== 2534912810)) return null;
  return {
    path,
    size: file.size,
    mtime: file.mtimeMs,
    legacy,
  };
}

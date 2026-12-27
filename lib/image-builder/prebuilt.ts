import * as fs from 'node:fs/promises';
import path from 'node:path';
import { constants } from 'node:fs';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { gzip, gunzip } from 'node:zlib';
import { promisify } from 'node:util';
const zip = promisify(gzip), unzip = promisify(gunzip);
export const digest = (data: Uint8Array) => createHash('sha256').update(data).digest('hex');
export type Chunk = { bytes: number; rawSha256: string; gzipSha256: string };
export type Prebuilt = { version: 1; osVersion: string; kernel: string; assetDigest: string; imageId: string; imageTag: string; bytes: number; rawSha256: string; chunkSize: number; chunks: Chunk[] };
async function readExactly(handle: fs.FileHandle, size: number, position: number) {
  const buffer = Buffer.allocUnsafe(size); let offset = 0;
  while (offset < size) { const { bytesRead } = await handle.read(buffer, offset, size - offset, position + offset); if (!bytesRead) throw Error('Truncated prebuilt image'); offset += bytesRead; }
  return buffer;
}
export async function prepareChunks(image: string, destination: string, metadata: Pick<Prebuilt, 'assetDigest' | 'imageId' | 'imageTag'>, chunkSize = 8 * 1024 ** 2): Promise<Prebuilt> {
  await fs.mkdir(path.join(destination, 'chunks'), { recursive: true, mode: 0o700 });
  const input = await fs.open(image, 'r'); const bytes = (await input.stat()).size, rawHash = createHash('sha256'); const chunks: Chunk[] = [];
  try { for (let pos = 0; pos < bytes; pos += chunkSize) {
    const raw = await readExactly(input, Math.min(chunkSize, bytes - pos), pos); const compressed = await zip(raw, { level: 6 });
    if (digest(await unzip(compressed)) !== digest(raw)) throw Error('Compression readback failed');
    rawHash.update(raw); const entry = { bytes: raw.length, rawSha256: digest(raw), gzipSha256: digest(compressed) };
    await fs.writeFile(path.join(destination, 'chunks', `${chunks.length}.gz`), compressed, { mode: 0o600 }); chunks.push(entry);
  } } finally { await input.close(); }
  return { version: 1, osVersion: '8.0.9+rev1', kernel: '6.18.48-yocto-standard', ...metadata, bytes, rawSha256: rawHash.digest('hex'), chunkSize, chunks };
}
export async function loadPrebuilt(directory: string, expectedDigest: string, assetDigest: string): Promise<Prebuilt> {
  if (!path.isAbsolute(directory) || !/^[a-f0-9]{64}$/.test(expectedDigest)) throw Error('Prebuilt not configured');
  const raw = await fs.readFile(path.join(directory, 'manifest.json')); if (digest(raw) !== expectedDigest) throw Error('Prebuilt manifest mismatch');
  const m = JSON.parse(raw.toString()) as Prebuilt;
  if (m.version !== 1 || m.assetDigest !== assetDigest || m.osVersion !== '8.0.9+rev1' || m.kernel !== '6.18.48-yocto-standard' || !/^sha256:[a-f0-9]{64}$/.test(m.imageId) || !/^omat-kiosk:[a-f0-9]{16,64}$/.test(m.imageTag) || !Number.isSafeInteger(m.chunkSize) || m.chunkSize < 1 || m.chunkSize > 32 * 1024 ** 2 || !Array.isArray(m.chunks) || m.chunks.length !== Math.ceil(m.bytes / m.chunkSize)) throw Error('Invalid prebuilt manifest');
  const input = await fs.open(path.join(directory, 'installer.img'), 'r'); const hash = createHash('sha256');
  try { if ((await input.stat()).size !== m.bytes) throw Error('Prebuilt size mismatch');
    for (let i = 0; i < m.chunks.length; i++) { const c = m.chunks[i]; if (c.bytes !== Math.min(m.chunkSize, m.bytes - i * m.chunkSize)) throw Error('Invalid chunk size'); const bytes = await readExactly(input, c.bytes, i * m.chunkSize); if (digest(bytes) !== c.rawSha256) throw Error('Prebuilt content mismatch'); hash.update(bytes); }
  } finally { await input.close(); }
  if (hash.digest('hex') !== m.rawSha256) throw Error('Prebuilt content mismatch'); return m;
}
/** Gzip supports concatenated members. Reuse verified compressed chunks; only
 * modified blocks are compressed. No personal bytes are written to the cache. */
export async function assembleDownload(image: string, directory: string, m: Prebuilt, output: string, progress: (done: number, total: number) => Promise<void> = async () => {}) {
  const input = await fs.open(image, 'r'), destination = await fs.open(output, 'wx', 0o600); const rawHash = createHash('sha256'), gzipHash = createHash('sha256'); let bytes = 0, changedChunks = 0;
  try {
    if ((await input.stat()).size !== m.bytes) throw Error('Personalized image size changed');
    for (let i = 0; i < m.chunks.length; i++) {
      await progress(i * m.chunkSize, m.bytes);
      const raw = await readExactly(input, m.chunks[i].bytes, i * m.chunkSize); rawHash.update(raw); let compressed: Buffer;
      if (digest(raw) === m.chunks[i].rawSha256) {
        compressed = await fs.readFile(path.join(directory, 'chunks', `${i}.gz`)); if (digest(compressed) !== m.chunks[i].gzipSha256) throw Error('Cached gzip checksum mismatch');
      } else { changedChunks++; compressed = await zip(raw, { level: 1 }); if (digest(await unzip(compressed)) !== digest(raw)) throw Error('Compression readback failed'); }
      gzipHash.update(compressed); await destination.writeFile(compressed); bytes += compressed.length;
    }
    await destination.sync(); await progress(m.bytes, m.bytes);
    return { bytes, sha256: gzipHash.digest('hex'), rawSha256: rawHash.digest('hex'), changedChunks, reusedChunks: m.chunks.length - changedChunks };
  } finally { await input.close(); await destination.close(); }
}

/** Node's COPYFILE_FICLONE silently falls back to a full copy on macOS.
 * Use its native clone command; elsewhere require a clone before falling back. */
export async function cloneTemplate(source: string, destination: string) {
  if (await fs.access(destination).then(() => true, () => false)) throw Error('Clone destination exists');
  try {
    if (process.platform === 'darwin') await promisify(execFile)('/bin/cp', ['-c', source, destination]);
    else await fs.copyFile(source, destination, constants.COPYFILE_FICLONE_FORCE | constants.COPYFILE_EXCL);
    return 'copy-on-write';
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (process.platform !== 'darwin' && !['ENOSYS', 'ENOTSUP', 'EOPNOTSUPP', 'EXDEV', 'EINVAL', 'ENOTTY'].includes(code || '')) throw error;
    await fs.rm(destination, { force: true });
    const space = await fs.statfs(path.dirname(destination));
    if (Number(space.bavail) * Number(space.bsize) < (await fs.stat(source)).size + 3 * 1024 ** 3) throw Error('diskSpace');
    await fs.copyFile(source, destination, constants.COPYFILE_EXCL); return 'full-copy';
  }
}

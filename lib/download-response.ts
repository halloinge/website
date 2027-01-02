import { createReadStream } from "node:fs";
import { Readable } from "node:stream";

type DownloadFile = { path: string; size: number; mtime: number };

// Callers use fixed names, never request-derived paths or attachment names.
export function downloadResponse(request: Request, image: DownloadFile | null, filename: string, type: string) {
  if (!image) return new Response(null, { status: 404 });

  const { size, mtime } = image;
  const etag = `"${size}-${mtime}"`;
  const headers = new Headers({
    "Accept-Ranges": "bytes",
    "Cache-Control": "private, no-store, no-transform",
    "Content-Disposition": `attachment; filename="${filename}"`,
    "Content-Type": type,
    "X-Content-Type-Options": "nosniff",
    ETag: etag,
  });
  const ifRange = request.headers.get("if-range");
  const range = request.method === "GET" && (!ifRange || ifRange === etag)
    ? request.headers.get("range") : null;
  let start = 0;
  let end = size - 1;
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/i.exec(range);
    if (!match || (!match[1] && !match[2])) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    }
    if (match[1]) {
      start = Number(match[1]);
      if (match[2]) end = Math.min(end, Number(match[2]));
    } else {
      start = Math.max(0, size - Number(match[2]));
    }
    if (!Number.isSafeInteger(start) || start > end) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    }
    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  }
  headers.set("Content-Length", String(end - start + 1));
  if (request.method === "HEAD") return new Response(null, { headers });
  const stream = createReadStream(image.path, { start, end, signal: request.signal });
  const body = Readable.toWeb(stream, {
    strategy: new ByteLengthQueuingStrategy({ highWaterMark: 256 * 1024 }),
  });
  return new Response(body as ReadableStream<Uint8Array>, {
    status: range ? 206 : 200,
    headers,
  });
}

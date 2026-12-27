import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { Readable } from 'node:stream';
import path from 'node:path';
import { BuilderError, location, ownJob } from '@/lib/image-builder/core';
import { endpoint, session } from '@/lib/image-builder/http';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(request: Request, context: { params: Promise<{ id: string }> }) { return endpoint(async () => {
  const job = await ownJob((await context.params).id, await session()); if (job.phase !== 'complete') throw new BuilderError('notReady', 409);
  const file = path.join(location('jobs', job.id), 'omat-latitude-7320.img.gz'); const info = await stat(file);
  let start = 0, end = info.size - 1; const range = request.headers.get('range');
  if (range) { const match = /^bytes=(\d+)-(\d*)$/.exec(range); if (!match) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${info.size}` } }); start = Number(match[1]); end = match[2] ? Number(match[2]) : end; if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end || end >= info.size) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${info.size}` } }); }
  const headers: Record<string, string> = { 'Content-Type': 'application/gzip', 'Content-Disposition': 'attachment; filename="omat-latitude-7320.img.gz"', 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes', 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' };
  if (range) headers['Content-Range'] = `bytes ${start}-${end}/${info.size}`;
  const stream = createReadStream(file, { start, end, signal: request.signal });
  return new Response(Readable.toWeb(stream) as ReadableStream<Uint8Array>, { status: range ? 206 : 200, headers });
}); }

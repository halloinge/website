import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import * as fs from 'node:fs/promises';
import path from 'node:path';
import type { BuildInput, Job, PublicJob, Session } from './types.ts';
export const COOKIE = 'omat_image_builder';
export const TTL = 24 * 60 * 60 * 1000;
export const active = (phase: string) => !['complete', 'failed', 'cancelled'].includes(phase);
export class BuilderError extends Error { code: string; status: number; constructor(code: string, status = 400) { super(code); this.code = code; this.status = status; } }
export function settings() {
  const root = process.env.IMAGE_BUILDER_DATA_DIR;
  const secret = process.env.IMAGE_BUILDER_SECRET;
  const origin = process.env.IMAGE_BUILDER_ORIGIN;
  if (process.env.IMAGE_BUILDER_ENABLED !== 'true' || !root || !path.isAbsolute(root) || !secret || !/^[a-f0-9]{64}$/i.test(secret) || !origin) throw new BuilderError('unavailable', 503);
  const url = new URL(origin);
  if (url.origin !== origin || (url.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(url.hostname))) throw new BuilderError('unavailable', 503);
  return { root, secret: Buffer.from(secret, 'hex'), origin, secure: url.protocol === 'https:' };
}
export function identifier(value: string) { if (!/^[a-f0-9]{64}$/.test(value)) throw new BuilderError('notFound', 404); return value; }
export const newId = () => randomBytes(32).toString('hex');
export function location(kind: 'sessions' | 'jobs', id: string) { return path.join(settings().root, kind, identifier(id)); }
export async function initialize() {
  const { root } = settings();
  await fs.mkdir(root, { recursive: true, mode: 0o700 });
  // This storage is mounted at runtime. Never trace its contents into the website image.
  for (const dir of ['sessions', 'jobs', 'cache']) {
    await fs.mkdir(path.join(/* turbopackIgnore: true */ root, dir), { recursive: true, mode: 0o700 });
  }
}
export async function atomic(file: string, value: unknown) { const tmp = `${file}.${newId()}.tmp`; await fs.writeFile(tmp, JSON.stringify(value), { mode: 0o600 }); await fs.rename(tmp, file); }
export function encrypt(value: unknown) { const iv = randomBytes(12); const cipher = createCipheriv('aes-256-gcm', settings().secret, iv); const bytes = Buffer.concat([cipher.update(JSON.stringify(value)), cipher.final()]); return Buffer.concat([iv, cipher.getAuthTag(), bytes]).toString('base64'); }
export function decrypt<T>(value: string): T { const bytes = Buffer.from(value, 'base64'); const cipher = createDecipheriv('aes-256-gcm', settings().secret, bytes.subarray(0, 12)); cipher.setAuthTag(bytes.subarray(12, 28)); return JSON.parse(Buffer.concat([cipher.update(bytes.subarray(28)), cipher.final()]).toString()); }
export async function saveSession(session: Session) { await fs.writeFile(location('sessions', session.id), encrypt(session), { mode: 0o600, flag: 'wx' }); }
export async function getSession(id?: string) {
  if (!id) throw new BuilderError('signIn', 401);
  let session: Session;
  try { session = decrypt<Session>(await fs.readFile(location('sessions', id), 'utf8')); } catch { throw new BuilderError('signIn', 401); }
  if (session.id !== id || session.expiresAt <= Date.now()) throw new BuilderError('signIn', 401);
  return session;
}
export async function readJob(id: string) { try { return JSON.parse(await fs.readFile(path.join(location('jobs', id), 'job.json'), 'utf8')) as Job; } catch { throw new BuilderError('notFound', 404); } }
export async function ownJob(id: string, session: Session) { const job = await readJob(id); if (job.owner !== session.id || job.expiresAt <= Date.now()) throw new BuilderError('notFound', 404); return job; }
export function publicJob(job: Job): PublicJob { const { owner: _owner, userId: _userId, ...rest } = job; void _owner; void _userId; return rest; }
export async function allJobs() { await initialize(); const ids = (await fs.readdir(path.join(settings().root, 'jobs'))).filter(id => /^[a-f0-9]{64}$/.test(id)); const results = await Promise.all(ids.map(id => readJob(id).catch(() => null))); return results.filter((j): j is Job => j !== null); }
export async function ready() { try { const heartbeat = JSON.parse(await fs.readFile(path.join(settings().root, 'worker.json'), 'utf8')); return heartbeat.ready === true && Date.now() - heartbeat.at < 45_000; } catch { return false; } }
export function validateInput(value: unknown): BuildInput {
  if (!value || typeof value !== 'object') throw new BuilderError('invalidInput');
  const v = value as Record<string, unknown>;
  if (!Number.isSafeInteger(v.fleetId) || Number(v.fleetId) < 1 || typeof v.deviceName !== 'string' || !/^[\p{L}\p{N} _.-]{1,48}$/u.test(v.deviceName) || v.acknowledged !== true || typeof v.kioskUrl !== 'string' || v.kioskUrl.length > 240) throw new BuilderError('invalidInput');
  let url: URL;
  try { url = new URL(v.kioskUrl); } catch { throw new BuilderError('invalidInput'); }
  if (url.protocol !== 'https:' || url.username || url.password || url.hash || url.search || url.port || url.hostname === 'localhost' || !url.hostname.includes('.')) throw new BuilderError('invalidInput');
  return { fleetId: Number(v.fleetId), deviceName: v.deviceName.trim(), kioskUrl: url.href, acknowledged: true };
}
export function checkOrigin(request: Request) { if (request.headers.get('origin') !== settings().origin) throw new BuilderError('origin', 403); }
export async function body(request: Request): Promise<unknown> {
  checkOrigin(request);
  if (!request.headers.get('content-type')?.startsWith('application/json')) throw new BuilderError('invalidInput');
  const reader = request.body?.getReader(); if (!reader) throw new BuilderError('invalidInput');
  let size = 0; const chunks: Uint8Array[] = [];
  while (true) { const chunk = await reader.read(); if (chunk.done) break; size += chunk.value.length; if (size > 8192) { await reader.cancel(); throw new BuilderError('invalidInput', 413); } chunks.push(chunk.value); }
  try { return JSON.parse(Buffer.concat(chunks).toString()); } catch { throw new BuilderError('invalidInput'); }
}
export async function queueLock<T>(fn: () => Promise<T>) {
  await initialize(); const lock = path.join(settings().root, 'queue.lock');
  let handle; try { handle = await fs.open(lock, 'wx', 0o600); } catch { throw new BuilderError('busy', 409); }
  try { return await fn(); } finally { await handle.close(); await fs.unlink(lock); }
}

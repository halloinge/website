import { cookies } from 'next/headers';
import * as fs from 'node:fs/promises';
import path from 'node:path';
import { identity } from '@/lib/image-builder/balena';
import { active, allJobs, body, BuilderError, checkOrigin, COOKIE, initialize, location, newId, ready, saveSession, settings, TTL } from '@/lib/image-builder/core';
import { endpoint, json, session } from '@/lib/image-builder/http';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const attempts: number[] = [];
export async function GET() { return endpoint(async () => { let available = false; try { available = await ready(); } catch { /* Disabled by default. */ } try { const s = await session(); return json({ available, account: { username: s.username }, jobs: (await allJobs()).filter(j => j.owner === s.id && j.expiresAt > Date.now()).sort((a, b) => a.createdAt - b.createdAt).map(j => j.id) }); } catch { return json({ available, account: null, jobs: [] }); } }); }
export async function POST(request: Request) { return endpoint(async () => {
  const value = await body(request) as { token?: unknown };
  if (!await ready()) throw new BuilderError('unavailable', 503);
  while (attempts.length && attempts[0] < Date.now() - 60_000) attempts.shift();
  if (attempts.length >= 20) throw new BuilderError('busy', 429); attempts.push(Date.now());
  if (typeof value.token !== 'string' || !/^[a-zA-Z0-9._-]{20,512}$/.test(value.token)) throw new BuilderError('invalidKey', 401);
  // A connected session must explicitly disconnect before switching accounts.
  const existing = await session().catch(() => null); if (existing) throw new BuilderError('alreadyConnected', 409);
  let account; try { account = await identity(value.token); } catch { throw new BuilderError('invalidKey', 401); }
  await initialize(); const id = newId(); await saveSession({ id, ...account, token: value.token, expiresAt: Date.now() + TTL });
  (await cookies()).set(COOKIE, id, { httpOnly: true, secure: settings().secure, sameSite: 'strict', path: '/api/image-builder', maxAge: TTL / 1000 });
  return json({ account: { username: account.username } });
}); }
export async function DELETE(request: Request) { return endpoint(async () => { checkOrigin(request); const s = await session(); for (const j of (await allJobs()).filter(j => j.owner === s.id)) { const dir = location('jobs', j.id); if (active(j.phase)) await fs.writeFile(path.join(dir, 'cancel'), '', { mode: 0o600 }); await fs.rm(path.join(dir, 'credential'), { force: true }); }
  await fs.rm(location('sessions', s.id), { force: true }); (await cookies()).set(COOKIE, '', { httpOnly: true, secure: settings().secure, sameSite: 'strict', path: '/api/image-builder', maxAge: 0 }); return json({ ok: true }); }); }

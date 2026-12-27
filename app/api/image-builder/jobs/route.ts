import * as fs from 'node:fs/promises';
import path from 'node:path';
import { fleets } from '@/lib/image-builder/balena';
import { active, allJobs, atomic, body, BuilderError, encrypt, location, newId, publicJob, queueLock, ready, TTL, validateInput } from '@/lib/image-builder/core';
import { endpoint, json, session } from '@/lib/image-builder/http';
import type { Job } from '@/lib/image-builder/types';
export const runtime = 'nodejs';
export async function POST(request: Request) { return endpoint(async () => {
  const input = validateInput(await body(request)); const s = await session();
  if (!await ready()) throw new BuilderError('unavailable', 503);
  const fleet = (await fleets(s.token)).find(f => f.id === input.fleetId); if (!fleet) throw new BuilderError('fleetAccess', 403);
  return queueLock(async () => {
    const jobs = await allJobs(); if (jobs.some(j => j.userId === s.userId && active(j.phase))) throw new BuilderError('alreadyBuilding', 409);
    if (jobs.filter(j => active(j.phase)).length >= 3 || jobs.filter(j => j.userId === s.userId && j.createdAt > Date.now() - 3600_000).length >= 3) throw new BuilderError('busy', 429);
    const id = newId(); const dir = location('jobs', id); await fs.mkdir(dir, { mode: 0o700 });
    const job: Job = { id, owner: s.id, userId: s.userId, fleet, input, phase: 'queued', createdAt: Date.now(), updatedAt: Date.now(), expiresAt: Date.now() + TTL };
    await fs.writeFile(path.join(dir, 'credential'), encrypt({ token: s.token }), { mode: 0o600 });
    await atomic(path.join(dir, 'job.json'), job);
    return json(publicJob(job), 202);
  });
}); }

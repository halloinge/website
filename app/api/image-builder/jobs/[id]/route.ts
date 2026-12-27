import * as fs from 'node:fs/promises';
import path from 'node:path';
import { active, checkOrigin, location, ownJob, publicJob } from '@/lib/image-builder/core';
import { endpoint, json, session } from '@/lib/image-builder/http';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
type Context = { params: Promise<{ id: string }> };
export async function GET(_request: Request, context: Context) { return endpoint(async () => json(publicJob(await ownJob((await context.params).id, await session())))); }
export async function DELETE(request: Request, context: Context) { return endpoint(async () => { checkOrigin(request); const job = await ownJob((await context.params).id, await session()); if (active(job.phase)) await fs.writeFile(path.join(location('jobs', job.id), 'cancel'), '', { mode: 0o600 }); return json({ ok: true }); }); }

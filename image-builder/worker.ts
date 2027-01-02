import * as fs from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import { execFile, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { setTimeout as sleep } from 'node:timers/promises';
import { active, allJobs, atomic, decrypt, initialize, location, settings } from '../lib/image-builder/core.ts';
import { inspectImages } from '../lib/image-builder/docker.ts';
import { client, fleets, identity, verifyReleaseImage } from '../lib/image-builder/balena.ts';
import { loadPrebuilt, assembleDownload, cloneTemplate, restoreTemplate, verifyChunks } from '../lib/image-builder/prebuilt.ts';
import type { Prebuilt } from '../lib/image-builder/prebuilt.ts';
import type { Job, Phase } from '../lib/image-builder/types.ts';

const { root } = settings();
const assets = process.env.IMAGE_BUILDER_ASSETS_DIR || '';
const prebuiltDir = process.env.IMAGE_BUILDER_PREBUILT_DIR || '';
let prebuilt: Prebuilt;
let chunksOnly = false;
async function hasSpace() {
  const space = await fs.statfs(root);
  return space.bavail * space.bsize >= 3 * 1024 ** 3 + (chunksOnly ? prebuilt.bytes : 0);
}
const cli = process.env.IMAGE_BUILDER_BALENA_CLI || 'balena';
const toolImage = process.env.IMAGE_BUILDER_TOOLS_IMAGE || 'omat-image-tools:builder-v2';
let stopping = false;
let current: Job | undefined;
process.on('SIGTERM', () => { stopping = true; });
process.on('SIGINT', () => { stopping = true; });

async function preflight() {
  chunksOnly = await fs.lstat(path.join(prebuiltDir, 'installer.img')).then(
    stat => { if (!stat.isFile()) throw Error('Invalid template'); return false; },
    error => { if (error.code !== 'ENOENT') throw error; return true; },
  );
  prebuilt = await (chunksOnly ? verifyChunks : loadPrebuilt)(prebuiltDir, process.env.IMAGE_BUILDER_PREBUILT_SHA256 || '', process.env.IMAGE_BUILDER_ASSET_MANIFEST_SHA256 || '');
  const manifestRaw = await fs.readFile(path.join(assets, 'manifest.json'));
  if (createHash('sha256').update(manifestRaw).digest('hex') !== prebuilt.assetDigest) throw Error('Assets changed');
  const manifest = JSON.parse(manifestRaw.toString());
  for (const [name, expected] of Object.entries(manifest.files)) {
    if (path.isAbsolute(name) || name.split('/').includes('..')) throw Error('Invalid asset path');
    const file = path.join(assets, name);
    if (!(await fs.lstat(file)).isFile() || createHash('sha256').update(await fs.readFile(file)).digest('hex') !== expected) throw Error('Assets changed');
  }
  if (manifest.kernel !== prebuilt.kernel) throw Error('Asset kernel mismatch');
  for (const [command, args] of [[cli, ['--version']], ['docker', ['info', '--format', '{{.ServerVersion}}']]] as [string, string[]][]) {
    await new Promise<void>((resolve, reject) => {
      const child = spawn(command, args, { stdio: 'ignore', timeout: 15_000 });
      child.on('error', () => reject(Error('Worker dependency unavailable')));
      child.on('close', code => code === 0 ? resolve() : reject(Error('Worker dependency unavailable')));
    });
  }
  await inspectImages(
    async args => (await promisify(execFile)('docker', args, { timeout: 15_000 })).stdout,
    [{ tag: prebuilt.imageTag, id: prebuilt.imageId }, { tag: toolImage }],
  );
}
async function cancelled(job: Job) { return stopping || Date.now() > job.createdAt + 90 * 60_000 || await fs.access(path.join(location('jobs', job.id), 'cancel')).then(() => true, () => false); }
async function phase(job: Job, phase: Phase) { if (active(phase) && await cancelled(job)) throw Error('cancelled'); const now = Date.now(); job.timings = { ...job.timings, [job.phase]: (job.timings?.[job.phase] || 0) + now - job.updatedAt }; job.phase = phase; job.updatedAt = now; delete job.progress; await atomic(path.join(location('jobs', job.id), 'job.json'), job); console.log(`${job.id.slice(0, 8)} ${phase}`); }
async function run(job: Job, command: string, args: string[], env: NodeJS.ProcessEnv, options: { output?: string; trackPreloader?: boolean } = {}) {
  if (await cancelled(job)) throw Error('cancelled');
  return new Promise<string>((resolve, reject) => {
    let output = ''; let failed = false; let checking = false;
    const child = spawn(command, args, { cwd: path.join(location('jobs', job.id), 'work'), env, stdio: ['ignore', 'pipe', 'pipe'], detached: process.platform !== 'win32' });
    const abort = () => { failed = true; try { process.kill(-child.pid!, 'SIGTERM'); } catch { child.kill(); } setTimeout(() => { try { process.kill(-child.pid!, 'SIGKILL'); } catch { /* exited */ } }, 5000).unref(); };
    const timer = setInterval(async () => {
      if (checking) return; checking = true;
      try {
        if (await cancelled(job)) abort();
        if (options.trackPreloader) {
          const inspect = spawn('docker', ['inspect', '--format', '{{.Id}}', 'balena-image-preloader'], { env, stdio: ['ignore', 'pipe', 'ignore'] }); let id = '';
          inspect.stdout.on('data', chunk => { id += chunk; });
          inspect.on('close', () => { if (/^[a-f0-9]{64}\s*$/.test(id)) void fs.writeFile(path.join(location('jobs', job.id), 'preloader-id'), id.trim(), { mode: 0o600 }); });
        }
      } finally { checking = false; }
    }, 1500);
    const collect = (chunk: Buffer) => { output = (output + chunk.toString()).slice(-512_000); };
    child.stdout.on('data', collect); child.stderr.on('data', collect);
    child.on('error', error => { clearInterval(timer); reject(error); });
    child.on('close', code => { clearInterval(timer); if (failed || code !== 0) reject(Error(failed ? 'cancelled' : `Command failed (${path.basename(command)}, exit ${code})`)); else resolve(output.replace(/\x1b\[[0-9;]*[A-Za-z]/g, '')); });
  });
}
async function cleanContainers(dir: string, id: string) {
  const preloader = await fs.readFile(path.join(dir, 'preloader-id'), 'utf8').catch(() => '');
  const names = [`omat-image-${id}`]; if (/^[a-f0-9]{64}$/.test(preloader)) names.push(preloader);
  for (const name of names) await new Promise<void>(resolve => { const p = spawn('docker', ['rm', '-f', name], { stdio: 'ignore' }); p.on('error', () => resolve()); p.on('close', () => resolve()); });
}
async function build(job: Job) {
  const dir = location('jobs', job.id), work = path.join(dir, 'work');
  await fs.mkdir(work, { mode: 0o700 });
  const authDir = path.join(work, 'auth'); await fs.mkdir(authDir, { mode: 0o700 });
  // Never use the worker operator's CLI account or environment-supplied API key.
  const env: NodeJS.ProcessEnv = { NODE_ENV: process.env.NODE_ENV || 'production', PATH: process.env.PATH, HOME: process.env.HOME, TMPDIR: process.env.TMPDIR, LANG: 'C.UTF-8', BALENARC_DATA_DIRECTORY: authDir, BALENARC_BALENA_URL: 'balena-cloud.com', BALENARC_API_URL: 'https://api.balena-cloud.com/', BALENARC_NO_SENTRY: '1', CI: '1', DOCKER_HOST: process.env.DOCKER_HOST, DOCKER_CONFIG: process.env.DOCKER_CONFIG, DOCKER_CONTEXT: process.env.DOCKER_CONTEXT };
  try {
    await phase(job, 'validating');
    if (!await hasSpace()) throw Error('diskSpace');
    const { token } = decrypt<{ token: string }>(await fs.readFile(path.join(dir, 'credential'), 'utf8'));
    const [account, accessibleFleets] = await Promise.all([identity(token), fleets(token)]);
    if (account.userId !== job.userId || !accessibleFleets.some(f => f.id === job.fleet.id && f.slug === job.fleet.slug)) throw Error('fleetAccess');
    const sdk = await client(token, authDir);
    // Cloud environment overrides the Compose value after the first connection.
    // Do not silently change a user's existing fleet settings.
    const variables = await Promise.all([sdk.models.application.envVar.getAllByApplication(job.fleet.id), sdk.models.service.var.getAllByApplication(job.fleet.id)]);
    if (variables.flat().some(v => { if (v.name !== 'KIOSK_URL') return false; try { return new URL(v.value).href !== job.input.kioskUrl; } catch { return true; } })) throw Error('fleetUrlConflict');
    await inspectImages(args => run(job, 'docker', args, env), [{ tag: prebuilt.imageTag, id: prebuilt.imageId }, { tag: toolImage }]);
    const source = path.join(work, 'source'); await fs.mkdir(source);
    const environment = JSON.parse(await fs.readFile(path.join(assets, 'environment.json'), 'utf8')); environment.KIOSK_URL = job.input.kioskUrl;
    const compose = { version: '2.1', volumes: { settings: {} }, services: { 'next-pwa': { image: prebuilt.imageTag, restart: 'always', privileged: true, network_mode: 'host', environment, volumes: ['settings:/data'], labels: { 'io.balena.features.dbus': '1', 'io.balena.features.supervisor-api': '1', 'io.balena.features.kernel-modules': '1', 'io.balena.features.firmware': '1', 'io.balena.features.extra-firmware': '1' }, healthcheck: { test: ['CMD', 'node', '-e', "fetch('http://127.0.0.1:3007/healthz').then(r=>{if(!r.ok)process.exit(1)}).catch(()=>process.exit(1))"], interval: '30s', timeout: '5s', start_period: '90s', retries: 3 } } } };
    await fs.writeFile(path.join(source, 'docker-compose.yml'), JSON.stringify(compose));
    await phase(job, 'release');
    const cacheKey = createHash('sha256').update(JSON.stringify([job.userId, job.fleet.id, prebuilt.assetDigest, prebuilt.imageId, job.input.kioskUrl])).digest('hex');
    const cacheFile = path.join(root, 'cache', `release-${cacheKey}.json`);
    const cached = await fs.readFile(cacheFile, 'utf8').then(JSON.parse).catch(() => null);
    let release = cached ? await sdk.models.release.get(cached.commit).catch(() => null) : null;
    if (!release || release.status !== 'success' || release.belongs_to__application.__id !== job.fleet.id) {
      // A Compose image reference skips compilation. The first use uploads the
      // prepared software into this user's registry; later requests reuse it.
      const deployed = await run(job, cli, ['deploy', job.fleet.slug, '--source', source, '--draft', '--nologupload', '--note', `Hallo Inge prebuilt ${prebuilt.assetDigest.slice(0, 16)}`], env);
      const match = /Release:\s+([a-f0-9]{32})/.exec(deployed); if (!match) throw Error('releaseNotFound');
      release = await sdk.models.release.get(match[1]);
    }
    if (release.status !== 'success' || release.belongs_to__application.__id !== job.fleet.id) throw Error('releaseMismatch');
    job.releaseCommit = release.commit; job.releaseId = release.id;
    const app = await sdk.models.application.get(job.fleet.id, { $select: 'uuid' });
    const state = (await sdk.models.device.getSupervisorTargetStateForApp(job.fleet.id, release.commit))[app.uuid];
    const apps = Object.values(state.apps); const targetApp = apps[0] as typeof apps[number] & { id: number };
    if (apps.length !== 1 || targetApp.id !== job.fleet.id || Object.keys(targetApp.releases).length !== 1) throw Error('releaseMismatch');
    const services = targetApp.releases[release.commit]?.services;
    if (!services || Object.keys(services).length !== 1 || !services['next-pwa']) throw Error('releaseMismatch');
    await verifyReleaseImage(sdk, services['next-pwa'].image, prebuilt.imageId);
    await atomic(cacheFile, { commit: release.commit });
    await phase(job, 'configure');
    const provisioningExpiry = new Date(Date.now() + 30 * 86400_000).toISOString().slice(0, 10);
    const config = await sdk.models.os.getConfig(job.fleet.id, { version: prebuilt.osVersion, deviceType: 'generic-amd64', network: 'ethernet', developmentMode: false, appUpdatePollInterval: 10, provisioningKeyName: `Hallo Inge image ${job.id.slice(0, 12)}`, provisioningKeyExpiryDate: provisioningExpiry });
    await fs.writeFile(path.join(work, 'config.json'), JSON.stringify({ ...config, initialDeviceName: job.input.deviceName }), { mode: 0o600 });
    await sdk.auth.logout(); await fs.rm(authDir, { recursive: true, force: true });
    await fs.writeFile(path.join(work, 'target-state.json'), JSON.stringify(state), { mode: 0o600 });
    await fs.writeFile(path.join(work, 'job-spec.json'), JSON.stringify({ fleetId: job.fleet.id, releaseId: job.releaseId, releaseCommit: job.releaseCommit, kioskUrl: job.input.kioskUrl }), { mode: 0o600 });
    const image = path.join(work, 'installer.img');
    if (chunksOnly) {
      await restoreTemplate(prebuiltDir, process.env.IMAGE_BUILDER_PREBUILT_SHA256 || '', prebuilt.assetDigest, work);
    } else {
      await cloneTemplate(path.join(prebuiltDir, 'installer.img'), image);
    }
    await fs.chmod(image, 0o600);
    const remaining = await fs.statfs(root); if (Number(remaining.bavail) * Number(remaining.bsize) < 3 * 1024 ** 3) throw Error('diskSpace');
    await phase(job, 'hardware');
    await run(job, 'docker', ['run', '--rm', '--name', `omat-image-${job.id}`, '--privileged', '--network', 'none', '--read-only', '--tmpfs', '/tmp', '--tmpfs', '/mnt', '--mount', `type=bind,src=${work},dst=/work`, '--mount', `type=bind,src=${assets},dst=/assets,readonly`, '--mount', `type=bind,src=${prebuiltDir},dst=/template,readonly`, '--entrypoint', 'bash', toolImage, '/opt/omat/personalize.sh'], env);
    await phase(job, 'compress');
    let lastProgress = 0;
    const temp = path.join(dir, 'download.partial');
    const result = await assembleDownload(image, prebuiltDir, prebuilt, temp, async (done, total) => {
      if (await cancelled(job)) throw Error('cancelled');
      if (Date.now() - lastProgress > 1000 || done === total) { lastProgress = Date.now(); job.progress = { done, total }; await atomic(path.join(dir, 'job.json'), job); }
    });
    if (await cancelled(job)) throw Error('cancelled');
    Object.assign(job, { bytes: result.bytes, sha256: result.sha256, reusedChunks: result.reusedChunks, changedChunks: result.changedChunks });
    await fs.rename(temp, path.join(dir, 'omat-latitude-7320.img.gz'));
    await fs.writeFile(path.join(dir, 'manifest.json'), JSON.stringify({ model: 'Latitude 7320 Detachable', os: prebuilt.osVersion, kernel: prebuilt.kernel, template: process.env.IMAGE_BUILDER_PREBUILT_SHA256, fleet: job.fleet, release: job.releaseId, commit: job.releaseCommit, kioskUrl: job.input.kioskUrl, ...result, provisioningExpiry }, null, 2), { mode: 0o600 });
    await phase(job, 'complete');
  } catch (error) {
    const message = (error as NodeJS.ErrnoException)?.code === 'ENOSPC' ? 'diskSpace' : error instanceof Error ? error.message : '';
    // Keep Docker diagnostics actionable without logging CLI output or credentials.
    const cause = error instanceof Error ? error.cause : undefined;
    if (cause instanceof Error) {
      const code = (cause as NodeJS.ErrnoException).code;
      const detail = cause instanceof SyntaxError ? 'invalid JSON from Docker inspection'
        : code && /^[A-Z_]{2,32}$/.test(code) ? code
        : /^Command failed \(.*exit [0-9]+\)$/.test(cause.message) ? cause.message
        : 'Docker inspection failed';
      console.error(`${job.id.slice(0, 8)} ${job.phase}: ${detail}`);
    }
    const errorCode = (error as NodeJS.ErrnoException)?.code;
    if (typeof errorCode === 'string' && /^[A-Z_]{2,32}$/.test(errorCode)) console.error(`${job.id.slice(0, 8)} ${job.phase}: ${errorCode}`);
    job.error = ['diskSpace', 'fleetAccess', 'dockerBusy', 'dockerUnavailable', 'prebuiltMismatch', 'fleetUrlConflict'].includes(message) ? message : 'buildFailed';
    if (/^Command failed \(.*exit [0-9]+\)$/.test(message)) console.error(`${job.id.slice(0, 8)} ${job.phase}: ${message}`);
    await phase(job, await cancelled(job) || message === 'cancelled' ? 'cancelled' : 'failed');
  } finally { await cleanContainers(dir, job.id); await fs.rm(path.join(dir, 'credential'), { force: true }); await fs.rm(work, { recursive: true, force: true }); await fs.rm(path.join(dir, 'download.partial'), { force: true }); }
}

// A release check must never pick up queued customer jobs.
if (process.argv.includes('--check')) {
  await preflight();
  console.log('Image builder preflight passed.');
  process.exit(0);
}

await initialize();
// Single worker per private data directory; never silently take over a live worker.
const lock = path.join(root, 'worker.lock');
const previous = await fs.readFile(lock, 'utf8').catch(() => '');
if (previous) { const pid = Number(previous); let alive = false; try { if (pid !== process.pid) { process.kill(pid, 0); alive = true; } } catch { /* previous worker stopped */ } if (alive) throw Error('Worker already running'); await fs.unlink(lock); }
await fs.writeFile(lock, String(process.pid), { flag: 'wx', mode: 0o600 });
let assetReady = false;
try { await preflight(); assetReady = true; } catch { console.error('Worker is unavailable: verify the prebuilt template, assets, Balena CLI, Docker and the tools image; then restart.'); }
const heartbeat = async () => atomic(path.join(root, 'worker.json'), { at: Date.now(), ready: assetReady && !stopping && await hasSpace() });
await heartbeat(); const timer = setInterval(() => { void heartbeat(); }, 10_000);
try {
  for (const j of await allJobs()) if (active(j.phase) && j.phase !== 'queued') { await cleanContainers(location('jobs', j.id), j.id); j.error = 'workerRestarted'; await phase(j, 'failed'); await fs.rm(path.join(location('jobs', j.id), 'credential'), { force: true }); await fs.rm(path.join(location('jobs', j.id), 'work'), { recursive: true, force: true }); }
  while (!stopping) {
    const now = Date.now();
    for (const file of await fs.readdir(path.join(root, 'sessions'))) { if (!/^[a-f0-9]{64}$/.test(file)) continue; const p = path.join(root, 'sessions', file); try { if (decrypt<{ expiresAt: number }>(await fs.readFile(p, 'utf8')).expiresAt < now) await fs.unlink(p); } catch { await fs.rm(p, { force: true }); } }
    const jobs = await allJobs();
    for (const j of jobs) if (j.expiresAt <= now && !active(j.phase)) await fs.rm(location('jobs', j.id), { recursive: true, force: true });
    const qlock = path.join(root, 'queue.lock'); const qstat = await fs.stat(qlock).catch(() => null); if (qstat && now - qstat.mtimeMs > 60_000) await fs.rm(qlock, { force: true });
    current = jobs.filter(j => j.phase === 'queued').sort((a, b) => a.createdAt - b.createdAt)[0];
    if (current && assetReady) await build(current); else await sleep(2000);
    current = undefined;
  }
} finally { clearInterval(timer); await heartbeat(); await fs.rm(lock, { force: true }); }

import { getSdk } from 'balena-sdk';
import { BuilderError } from './core.ts';
import type { Fleet } from './types.ts';
export function client(token: string, dataDirectory: string | false = false) {
  // The SDK defaults to a one-minute interval; explicitly rate-limit per second.
  const sdk = getSdk({ apiUrl: 'https://api.balena-cloud.com/', dataDirectory, requestLimit: 3, requestLimitInterval: 1000 });
  return sdk.auth.loginWithToken(token).then(() => sdk);
}
export async function identity(token: string) {
  const sdk = await client(token);
  const actor = await sdk.auth.whoami();
  if (!actor || actor.actorType !== 'user') throw new BuilderError('invalidKey', 401);
  return { username: actor.username, userId: actor.actorTypeId };
}
export async function fleets(token: string): Promise<Fleet[]> {
  const sdk = await client(token);
  const apps = await sdk.models.application.getAllDirectlyAccessible({ $select: ['id', 'app_name', 'slug'], $expand: { is_for__device_type: { $select: ['slug'] } } });
  return apps.filter(app => app.is_for__device_type?.some(type => type.slug === 'generic-amd64')).map(app => ({ id: app.id, name: app.app_name, slug: app.slug }));
}

/** Verify the cloud release references the exact cached image config, rather
 * than assigning an unrelated registry digest to existing offline layers. */
export async function verifyReleaseImage(sdk: Awaited<ReturnType<typeof client>>, reference: string, imageId: string) {
  const match = /^(registry2?\.balena-cloud\.com)\/(v2\/[a-f0-9]+)@(sha256:[a-f0-9]{64})$/.exec(reference);
  if (!match) throw new BuilderError('releaseMismatch');
  const [, registry, repository, contentHash] = match;
  const { body } = await sdk.request.send({ baseUrl: 'https://api.balena-cloud.com/', url: '/auth/v1/token', qs: { service: registry, scope: `repository:${repository}:pull` } });
  const response = await fetch(`https://${registry}/v2/${repository}/manifests/${contentHash}`, { headers: { Authorization: `Bearer ${body.token}`, Accept: 'application/vnd.docker.distribution.manifest.v2+json, application/vnd.oci.image.manifest.v1+json' }, redirect: 'error', signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new BuilderError('releaseMismatch');
  const raw = Buffer.from(await response.arrayBuffer());
  const { createHash } = await import('node:crypto');
  if (raw.length > 1024 * 1024 || 'sha256:' + createHash('sha256').update(raw).digest('hex') !== contentHash || JSON.parse(raw.toString()).config?.digest !== imageId) throw new BuilderError('releaseMismatch');
}

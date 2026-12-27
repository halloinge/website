# Omat prebuilt image builder

Route: `/installation/image-builder`, linked from the Balena installation guide.
Every visitor uses **their own personal Balena API key and fleet**. No Omat Balena
account or shared Balena key is required. Visitors need only a browser and Etcher.

## Request workflow

The OS, kiosk, drivers, firmware and installer guard are prepared once per software
version. A request clones this account-neutral disk image and changes provisioning
configuration, fleet/release identities, device name and HTTPS kiosk URL.

The first request for a fleet/URL combination deploys the existing local kiosk
container into that user's Balena fleet as a **draft release**. It does not compile
software. Initial registry upload time depends on the connection. Later matching
requests reuse the verified release; a different device name needs no new release.
Before mapping the cached layers to the user's release, the worker verifies the
registry manifest's config digest against the prebuilt container image ID.

The disk template contains no account key, provisioning key, fleet, patient account,
Wi-Fi credentials or pairing. It is seeded from pristine OS media using an OCI
export of the kiosk software. A configured customer image must never be used as the
shared disk template. Personal bytes never enter its compression cache.

The gzip cache contains 8 MiB members prepared and readback-verified once. Each
request reads its personalized image sequentially, reuses checksum-verified members
for unchanged blocks and compresses/readback-verifies only changed blocks. Their
concatenation is a standard gzip stream. Output and raw SHA-256 hashes are computed
in that same pass. The UI reports processed bytes during assembly. Missing or
mismatched templates disable the worker; there is no slow source-build fallback.

## Supported hardware

Dell **Latitude 7320 Detachable**, Generic x86_64 (GPT), internal `/dev/nvme0n1`.
The package pins balenaOS **8.0.9+rev1** and kernel **6.18.48-yocto-standard**.
It includes the kiosk, Intel graphics/media runtime, camera/audio modules and
firmware, internal audio defaults and local Wi-Fi onboarding.

`KIOSK_URL` defaults to **https://omat.wirewire.de**. Conflicting fleet/service URL
variables stop the request. The builder does not change existing fleet settings;
a dedicated empty fleet is recommended. Existing devices are not rolled forward:
the new release is a draft and the new device is pinned to it.

The installer checks the Dell model, then automatically overwrites the internal
NVMe SSD. Secure Boot must be disabled. Users acknowledge this before requesting
an image. The provisioning key expires after 30 days. Release and provisioning
resources remain in the user's Balena account if a request fails or is cancelled;
users can remove them there. The hosted Omat interface needs internet access.
Physical fresh-install checks of Wi-Fi, display, touch, both cameras and audio
remain required before guaranteeing hardware support for a new template version.

## Prepare a software version (operator, once)

Use Node 24, Python 3, Docker and Balena CLI 24.1.3. Run from the website directory. Prepare
assets from the verified AvatarMediKi checkout and matching driver bundle:

```bash
node image-builder/prepare-assets.mjs \
  /path/to/avatarmediki /path/to/verified/latitude-payload /opt/omat-image-assets
```

The destination must not exist. Keep the printed asset manifest digest. Assets
exclude local environment files and contain no fleet configuration. Deploy the
hardware components only where their licenses permit.

Build the amd64 kiosk once, using 16–64 hexadecimal characters from that digest as
`YOUR_ASSET_HASH`. Obtain pristine, unconfigured OS media:

```bash
docker build --platform linux/amd64 -t omat-kiosk:YOUR_ASSET_HASH \
  /opt/omat-image-assets/kiosk
balena os download generic-amd64 --version 8.0.9+rev1 \
  --type installation-media --output /private/pristine.img
docker build -f image-builder/Dockerfile.tools -t omat-image-tools:builder-v2 .
node image-builder/prepare-template.mjs \
  /private/pristine.img /opt/omat-image-assets /opt/omat-image-prebuilt \
  omat-kiosk:YOUR_ASSET_HASH
```

The template destination must not exist. Preparation exports the local container,
seeds clean OS media, installs hardware once, verifies filesystems, and produces
`installer.img`, `kiosk.tar.gz`, gzip blocks and a manifest. Zero-filled blocks
are deallocated where the filesystem supports it, with unchanged-byte verification. It prints the digest for
`IMAGE_BUILDER_PREBUILT_SHA256`. This operation may take several minutes; it never
runs inside a visitor's request. The privileged preparation helper pins
`balena-preload` 18.0.5. Keep completed versions immutable and read-only.

## Refresh a neutral template with unchanged OS and drivers

For a kiosk-only update, `refresh-template.mjs` can clone a previously verified,
account-neutral template instead of resizing pristine OS media again. Keep the
old version and its manifest digest in the operator environment until the refresh
finishes. Prepare a new asset directory, verify the new amd64 container against
those sources and tag it with the new asset digest. Then run:

```bash
node --env-file=.env.local image-builder/refresh-template.mjs \
  /opt/omat-image-prebuilt-old /opt/omat-image-assets-new \
  /opt/omat-image-prebuilt-new omat-kiosk:NEW_ASSET_HASH
```

The destination must not exist. The tool verifies the old manifest and raw image,
rejects account configuration or non-empty application state, and replaces only
the cached kiosk container in a private clone. It requires the existing
`omat-template-tools:18.0.5` helper. It does not activate or finalize the result.
Independently verify packaged source hashes, neutral configuration, hardware,
boot settings and filesystems before preparing the compression cache:

```bash
node image-builder/finalize-template.ts /opt/omat-image-prebuilt-new \
  NEW_FULL_ASSET_DIGEST /opt/omat-image-prebuilt-new/kiosk.tar.gz.json
```

Set the new asset/template paths and manifest digests in the worker environment,
then restart the local web process and worker. A software update with changed OS,
kernel or driver payload must use the full preparation workflow above.

## Hosting

Next.js serves same-origin APIs and authenticated downloads. One separate worker
runs jobs serially using a dedicated Docker daemon. **Never give the public web
process the Docker socket.** Use a dedicated Linux amd64 worker host with fast SSD
storage. The initial implementation supports one Next.js instance, one worker and
a shared private spool filesystem; it is not a static/serverless image build.

Copy the complete template and asset directories to the worker. Paths mounted by
its nested Docker containers must match host paths exactly. The supplied Compose
file uses `/var/lib/omat-image-builder`, `/opt/omat-image-assets` and
`/opt/omat-image-prebuilt`. If the web service runs elsewhere, provide the spool
through a private filesystem; never expose that directory over public HTTP.

```bash
docker load --input /opt/omat-image-prebuilt/kiosk.tar.gz
sudo install -d -m 700 /var/lib/omat-image-builder
cp image-builder/.env.example image-builder/.env.worker
chmod 600 image-builder/.env.worker
openssl rand -hex 32
```

Use that random value for `IMAGE_BUILDER_SECRET`: **it is the server's encryption
secret, not a Balena API key**. Configure the actual public HTTPS origin, asset and
template digests, and tools image. No Balena key belongs in deployment environment
files. Give Next.js the same enabled/origin/encryption-secret/spool settings via its
hosting platform or a private `.env.local`. Its runtime user needs private spool
read/write access; do not make the directory world-readable.

```bash
docker compose -f image-builder/compose.worker.yml up -d --build
npm ci
npm run build
npm start
```

For local use, set `IMAGE_BUILDER_ORIGIN=http://localhost:3306` and start
Next.js with `npm run start -- --hostname localhost --port 3306`. Use the same
`localhost` hostname for the browser, origin and server binding: binding Next.js
to `127.0.0.1` causes its normalized locale rewrite to become a separate request
and lose the German locale header in this Next.js version.

Native development worker:

```bash
node --env-file=.env.local image-builder/worker.ts
```

Startup verifies the template bytes, asset checksums, CLI, Docker and local images.
The UI accepts jobs only while the ready heartbeat is fresh. Deploy new templates
as immutable versions, update the configured digest/path and restart the worker.
Keep the prior version for rollback. Finished downloads are independent artifacts.

Reserve space for the raw template, compressed cache, OCI archive and retained
downloads. Preparation additionally needs resize scratch space; at least 40 GB free
is sensible. Requests require 3 GiB free before and after creating their private
clone. Copy-on-write avoids a full copy; other filesystems need another raw image
per active job. The old OS download cache is unused and may be removed after
verifying the template. No cache of configured customer disk images is shared.

Terminate HTTPS at the configured origin. Allow streamed multi-GB downloads and
HTTP ranges. Do not cache `/api/image-builder/*`, log request bodies/cookies, or
include the private spool in long-lived backups. Add per-IP login throttling at the
reverse proxy; the in-process login throttle is not distributed.

## Credentials and retention

Personal API keys are verified against Balena and stored encrypted with AES-256-GCM.
Random HttpOnly, SameSite=Strict cookies identify sessions. Keys never enter browser
localStorage or disk images. Sessions expire after 24 hours. Disconnect removes the
session and queued credentials and requests cancellation of active work; CLI
termination and private-directory cleanup can take a few seconds.

Each CLI invocation uses a per-job authentication directory and a restricted
environment. That directory is deleted before offline filesystem customization.
The personalizer has no network and sees only that job, read-only assets and the
neutral template. The downloaded image contains only its fleet provisioning
credential; treat it as private because it can register devices in that fleet.

Status/download access requires the originating session. Downloads expire 24 hours
after submission; without the session, create a new request. The running worker
removes expired files. Rotating the server encryption secret invalidates sessions
and pending credentials. Persistent release-cache entries contain only release
identities, are separated by account/fleet/version/URL, and are revalidated with the
requesting user's key before reuse.

Limits: one active job per Balena user, three globally, three submissions per user
per hour and a 90-minute deadline. Interrupted unfinished jobs fail visibly and
are cleaned up. Logs contain stages and sanitized failures, not raw CLI output.

## Verification

```bash
npm run image-builder:test
node --test tests/i18n-routing.test.mjs
npm run typecheck
npm run lint
npm run build
bash -n image-builder/customize.sh image-builder/personalize.sh
# With local Next.js and matching .env.local:
npm run image-builder:test:http
```

Unit tests cover encryption, ownership, input/origin validation, exact reconstruction
of personalized gzip streams, unchanged base data, changed-block reuse, corrupt
cache rejection and cancellation. Personalization tests reject foreign credentials,
registered device identities, wrong releases and substituted template images.
HTTP integration uses two synthetic sessions and a tiny gzip artifact, checks
ownership, authentication, ranges, expiry, logout and origin protection, then cleans
up. It never authenticates to Balena and must only run locally.

For release acceptance, build with a personal test key in a dedicated fleet, verify
the output checksum and fresh-install a Latitude. Confirm its account registration,
pinned release, selected HTTPS URL and hardware operation. Check download streaming
through the actual production proxy. The builder includes German and English strings; check both locale routes with
the same hostname used by the running server.


import * as fs from 'node:fs/promises';
import path from 'node:path';
import { prepareChunks, digest } from '../lib/image-builder/prebuilt.ts';
const [directory, assetDigest, metadataFile] = process.argv.slice(2);
if (!directory || !/^[a-f0-9]{64}$/.test(assetDigest || '')) throw Error('Usage: finalize-template.ts DIRECTORY ASSET_DIGEST OCI_METADATA_JSON');
const metadata = JSON.parse(await fs.readFile(metadataFile, 'utf8'));
const m = await prepareChunks(path.join(directory, 'installer.img'), directory, { assetDigest, imageId: metadata.imageId, imageTag: metadata.imageTag });
const raw = JSON.stringify(m); await fs.writeFile(path.join(directory, 'manifest.json'), raw, { flag: 'wx', mode: 0o600 });
console.log('IMAGE_BUILDER_PREBUILT_SHA256=' + digest(Buffer.from(raw)));

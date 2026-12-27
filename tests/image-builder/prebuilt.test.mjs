import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {gunzipSync} from 'node:zlib';
import {prepareChunks,assembleDownload,loadPrebuilt,digest,cloneTemplate} from '../../lib/image-builder/prebuilt.ts';
const metadata={assetDigest:'a'.repeat(64),imageId:'sha256:'+'b'.repeat(64),imageTag:'omat-kiosk:'+'c'.repeat(16)};
async function setup(){const dir=await fs.mkdtemp(path.join(os.tmpdir(),'omat-prebuilt-'));const raw=Buffer.alloc(1024*16,42);await fs.writeFile(path.join(dir,'installer.img'),raw);const m=await prepareChunks(path.join(dir,'installer.img'),dir,metadata,1024);const json=Buffer.from(JSON.stringify(m));await fs.writeFile(path.join(dir,'manifest.json'),json);return {dir,raw,m,manifestHash:digest(json)};}
test('only changed blocks are recompressed; concatenated gzip reconstructs the exact personal image',async()=>{const f=await setup();try{
 const personalized=Buffer.from(f.raw);personalized.write('personal fleet configuration',2048);await fs.writeFile(path.join(f.dir,'personal.img'),personalized);
 const r=await assembleDownload(path.join(f.dir,'personal.img'),f.dir,f.m,path.join(f.dir,'download.gz'));
 assert.equal(r.changedChunks,1);assert.equal(r.reusedChunks,15);const compressed=await fs.readFile(path.join(f.dir,'download.gz'));assert.deepEqual(gunzipSync(compressed),personalized);assert.equal(r.sha256,digest(compressed));assert.equal(r.rawSha256,digest(personalized));assert.deepEqual(await fs.readFile(path.join(f.dir,'installer.img')),f.raw);
}finally{await fs.rm(f.dir,{recursive:true,force:true});}});
test('template digest, asset version and raw content must match before enabling the worker',async()=>{const f=await setup();try{
 assert.equal((await loadPrebuilt(f.dir,f.manifestHash,metadata.assetDigest)).imageId,metadata.imageId);
 await assert.rejects(loadPrebuilt(f.dir,'0'.repeat(64),metadata.assetDigest));await assert.rejects(loadPrebuilt(f.dir,f.manifestHash,'d'.repeat(64)));
 await fs.writeFile(path.join(f.dir,'installer.img'),Buffer.alloc(f.raw.length,99));await assert.rejects(loadPrebuilt(f.dir,f.manifestHash,metadata.assetDigest));
}finally{await fs.rm(f.dir,{recursive:true,force:true});}});
test('corrupt compressed cache is rejected, and cancellation is checked between blocks',async()=>{const f=await setup();try{
 await fs.writeFile(path.join(f.dir,'chunks/0.gz'),'broken');await assert.rejects(assembleDownload(path.join(f.dir,'installer.img'),f.dir,f.m,path.join(f.dir,'bad.gz')),/checksum/);
 await assert.rejects(assembleDownload(path.join(f.dir,'installer.img'),f.dir,f.m,path.join(f.dir,'cancel.gz'),async()=>{throw Error('cancelled');}),/cancelled/);
}finally{await fs.rm(f.dir,{recursive:true,force:true});}});

test('native clone preserves the immutable base when the private copy is modified',async()=>{const f=await setup();try{const dest=path.join(f.dir,'clone.img');await cloneTemplate(path.join(f.dir,'installer.img'),dest);await assert.rejects(cloneTemplate(path.join(f.dir,'installer.img'),dest));const out=await fs.open(dest,'r+');await out.write(Buffer.from('private'),0,7,0);await out.close();assert.deepEqual(await fs.readFile(path.join(f.dir,'installer.img')),f.raw);}finally{await fs.rm(f.dir,{recursive:true,force:true});}});

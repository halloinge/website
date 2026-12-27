// Local integration only: creates two temporary test sessions in the configured
// private spool, never authenticates to Balena and never queues a build.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { newId, saveSession, location, atomic, settings, TTL } from '../../lib/image-builder/core.ts';
const origin = settings().origin;
assert.ok(['127.0.0.1','localhost'].includes(new URL(origin).hostname), 'Local test server required');
const a={id:newId(),userId:987651,username:'test-alice',token:'not-a-real-balena-key',expiresAt:Date.now()+TTL};
const b={...a,id:newId(),userId:987652,username:'test-bob'};
const id=newId(), dir=location('jobs',id);
await saveSession(a);await saveSession(b);await fs.mkdir(dir);
const content=gzipSync('Omat private download test');
const job={id,owner:a.id,userId:a.userId,fleet:{id:123,name:'Test',slug:'test/test'},input:{fleetId:123,deviceName:'Test',kioskUrl:'https://test.example.com/',acknowledged:true},phase:'complete',createdAt:Date.now(),updatedAt:Date.now(),expiresAt:Date.now()+TTL,bytes:content.length,sha256:createHash('sha256').update(content).digest('hex')};
await atomic(path.join(dir,'job.json'),job);await fs.writeFile(path.join(dir,'omat-latitude-7320.img.gz'),content,{mode:0o600});
const req=(suffix,session=a,init={})=>fetch(origin+'/api/image-builder'+suffix,{...init,headers:{cookie:`omat_image_builder=${session.id}`,origin,...init.headers}});
try {
 const status=await req('/jobs/'+id);assert.equal(status.status,200);const body=await status.json();assert.equal(body.sha256,job.sha256);assert.equal(body.owner,undefined);assert.equal(body.userId,undefined);
 assert.equal((await req('/jobs/'+id,b)).status,404);
 assert.equal((await req('/jobs/'+id+'/download',b)).status,404);
 assert.equal((await fetch(origin+'/api/image-builder/jobs/'+id+'/download')).status,401);
 const download=await req('/jobs/'+id+'/download');assert.equal(download.status,200);assert.equal(download.headers.get('cache-control'),'private, no-store');assert.deepEqual(Buffer.from(await download.arrayBuffer()),content);
 const range=await req('/jobs/'+id+'/download',a,{headers:{range:'bytes=2-7'}});assert.equal(range.status,206);assert.deepEqual(Buffer.from(await range.arrayBuffer()),content.subarray(2,8));
 assert.equal((await req('/jobs/'+id+'/download',a,{headers:{range:'bytes=9999-'}})).status,416);
 assert.equal((await req('/jobs/'+id,a,{method:'DELETE',headers:{origin:'https://evil.example.com'}})).status,403);
 const expired={...job,expiresAt:0};await atomic(path.join(dir,'job.json'),expired);assert.equal((await req('/jobs/'+id+'/download')).status,404);
 const logout=await req('/session',a,{method:'DELETE'});assert.equal(logout.status,200);assert.ok(logout.headers.get('set-cookie').includes('HttpOnly'));assert.equal((await req('/jobs/'+id)).status,401);
 console.log('10 HTTP checks passed: session isolation, download authorization, ranges, expiry, CSRF and logout. No Balena account used.');
} finally { await fs.rm(dir,{recursive:true,force:true});for(const session of [a,b])await fs.rm(location('sessions',session.id),{force:true}); }

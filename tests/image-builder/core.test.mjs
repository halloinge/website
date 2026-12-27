import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { encrypt, decrypt, identifier, newId, initialize, saveSession, getSession, location, atomic, ownJob, publicJob, validateInput, body, checkOrigin, queueLock, TTL } from '../../lib/image-builder/core.ts';
const root = await fs.mkdtemp(path.join(os.tmpdir(), 'omat-builder-test-'));
process.env.IMAGE_BUILDER_ENABLED='true'; process.env.IMAGE_BUILDER_DATA_DIR=root; process.env.IMAGE_BUILDER_SECRET=randomBytes(32).toString('hex'); process.env.IMAGE_BUILDER_ORIGIN='https://builder.example.com';
after(async()=>fs.rm(root,{recursive:true,force:true}));
await initialize();
const alice={id:newId(),userId:1,username:'alice',token:'private-alice-token',expiresAt:Date.now()+TTL};
const bob={id:newId(),userId:2,username:'bob',token:'private-bob-token',expiresAt:Date.now()+TTL};
test('encrypted credentials authenticate their ciphertext and never persist as plaintext',async()=>{
 await saveSession(alice); const ciphertext=await fs.readFile(location('sessions',alice.id),'utf8'); assert.ok(!ciphertext.includes(alice.token)); assert.deepEqual(decrypt(ciphertext),alice);
 const changed=Buffer.from(ciphertext,'base64');changed[changed.length-1]^=1;assert.throws(()=>decrypt(changed.toString('base64')));
 assert.equal((await fs.stat(location('sessions',alice.id))).mode & 0o777,0o600);
});
test('one user cannot retrieve another session’s job',async()=>{
 const id=newId();await fs.mkdir(location('jobs',id));const job={id,owner:alice.id,userId:1,expiresAt:Date.now()+TTL,phase:'complete'};await atomic(path.join(location('jobs',id),'job.json'),job);
 assert.equal((await ownJob(id,alice)).id,id);await assert.rejects(ownJob(id,bob),{code:'notFound'});assert.ok(!('owner' in publicJob(job)));assert.ok(!('userId' in publicJob(job)));
});
test('expired sessions cannot be reused',async()=>{const expired={...bob,expiresAt:0};await saveSession(expired);await assert.rejects(getSession(expired.id),{code:'signIn'});await assert.rejects(getSession(),{code:'signIn'});});
test('identifiers reject traversal and foreign paths',()=>{for(const value of ['../sessions/a','/etc/passwd','a/b','a'.repeat(63),'A'.repeat(64),'%2e%2e'])assert.throws(()=>identifier(value));assert.equal(identifier(alice.id),alice.id);});
const valid={fleetId:99,deviceName:'Omat Küche',kioskUrl:'https://omat.example.com',acknowledged:true};
test('only explicit, valid HTTPS image settings are accepted',()=>{
 assert.equal(validateInput(valid).kioskUrl,'https://omat.example.com/');
 for(const kioskUrl of ['http://omat.example.com','javascript:alert(1)','https://user:pass@example.com','https://example.com/#token','https://example.com/?secret=x','https://example.com:1234','https://localhost'])assert.throws(()=>validateInput({...valid,kioskUrl}));
 for(const change of [{fleetId:'99'},{fleetId:-1},{deviceName:'$(touch /tmp/a)'},{acknowledged:false},{deviceName:''}])assert.throws(()=>validateInput({...valid,...change}));
});
test('mutations reject cross-site and missing origins',()=>{for(const origin of ['', 'https://evil.example.com','null'])assert.throws(()=>checkOrigin(new Request('https://builder.example.com/api',{headers:{origin}})));checkOrigin(new Request('https://builder.example.com/api',{headers:{origin:process.env.IMAGE_BUILDER_ORIGIN}}));});
test('streamed JSON bodies are bounded even without Content-Length',async()=>{
 const request=(value)=>new Request('https://builder.example.com/api',{method:'POST',headers:{origin:process.env.IMAGE_BUILDER_ORIGIN,'content-type':'application/json'},body:value});
 assert.deepEqual(await body(request(JSON.stringify(valid))),valid);await assert.rejects(body(request('x'.repeat(8193))),{status:413});await assert.rejects(body(request('{broken')),{code:'invalidInput'});
});
test('queue lock excludes concurrent submissions and releases after failure',async()=>{let release;const gate=new Promise(resolve=>{release=resolve});const first=queueLock(async()=>{await gate});await new Promise(resolve=>setTimeout(resolve,10));await assert.rejects(queueLock(async()=>true),{code:'busy'});release();await first;await assert.rejects(queueLock(async()=>{throw Error('test')}));assert.equal(await queueLock(async()=>42),42);});
test('encryption uses a fresh nonce for every session write',()=>{assert.notEqual(encrypt(alice),encrypt(alice));});

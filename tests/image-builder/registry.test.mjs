import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {verifyReleaseImage} from '../../lib/image-builder/balena.ts';
const imageId='sha256:'+'a'.repeat(64);
const manifest=JSON.stringify({schemaVersion:2,config:{digest:imageId}});
const hash='sha256:'+createHash('sha256').update(manifest).digest('hex');
const reference='registry2.balena-cloud.com/v2/'+'b'.repeat(32)+'@'+hash;
test('registry mapping requires the exact manifest and image identity, using only a registry-scoped token',async()=>{
 const original=globalThis.fetch;let requests=0;
 const sdk={request:{send:async opts=>{assert.equal(opts.baseUrl,'https://api.balena-cloud.com/');assert.equal(opts.qs.scope,'repository:v2/'+'b'.repeat(32)+':pull');return {body:{token:'registry-scoped-test-token'}};}}};
 globalThis.fetch=async(url,options)=>{requests++;assert.equal(new URL(url).hostname,'registry2.balena-cloud.com');assert.equal(options.headers.Authorization,'Bearer registry-scoped-test-token');assert.equal(options.redirect,'error');return new Response(manifest);};
 try{await verifyReleaseImage(sdk,reference,imageId);await assert.rejects(verifyReleaseImage(sdk,reference,'sha256:'+'c'.repeat(64)));const before=requests;await assert.rejects(verifyReleaseImage(sdk,reference.replace('registry2.balena-cloud.com','evil.example'),imageId));assert.equal(requests,before);
 globalThis.fetch=async()=>new Response(manifest+' ');await assert.rejects(verifyReleaseImage(sdk,reference,imageId));
 globalThis.fetch=async()=>new Response('',{status:403});await assert.rejects(verifyReleaseImage(sdk,reference,imageId));
 }finally{globalThis.fetch=original;}
});

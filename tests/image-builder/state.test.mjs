import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const {sanitizeState}=createRequire(import.meta.url)('../../image-builder/sanitize-state.cjs');
const spec={fleetId:99,releaseId:55,releaseCommit:'a'.repeat(32),kioskUrl:'https://own.example.com/'};
function fixture(){return {pinDevice:true,apps:{'fleet-uuid':{id:99,releases:{[spec.releaseCommit]:{id:55,services:{'next-pwa':{id:1,image:'registry/image',composition:{privileged:true},environment:{KIOSK_URL:'http://old.example.com',UNRELATED_ACCOUNT_SECRET:'must-not-be-in-image'}}}}}}}};}
test('v3 service keys are recognized and fleet secrets are removed from preloaded environment',()=>{const s=sanitizeState(fixture(),spec,{BALENA_KIOSK:'1'});const service=s.apps['fleet-uuid'].releases[spec.releaseCommit].services['next-pwa'];assert.deepEqual(service.environment,{BALENA_KIOSK:'1',KIOSK_URL:spec.kioskUrl});assert.equal(service.composition.privileged,true);});
test('wrong fleet, release, service and HTTP address fail closed',()=>{
 for(const mismatch of [{fleetId:100},{releaseId:56},{releaseCommit:'b'.repeat(32)},{kioskUrl:'http://own.example.com'}])assert.throws(()=>sanitizeState(fixture(),{...spec,...mismatch},{}));
 const extra=fixture();extra.apps['fleet-uuid'].releases[spec.releaseCommit].services.other={};assert.throws(()=>sanitizeState(extra,spec,{}));
});

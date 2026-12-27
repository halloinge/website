import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {personalizeState}=createRequire(import.meta.url)('../../image-builder/personalize-state.cjs');
const spec={fleetId:99,releaseId:55,releaseCommit:'a'.repeat(32),kioskUrl:'https://own.example.com/'};
const template={imageId:'sha256:'+'b'.repeat(64),imageTag:'omat-kiosk:'+'c'.repeat(16)};
const ref='registry2.balena-cloud.com/v2/'+'d'.repeat(32)+'@sha256:'+'e'.repeat(64);
const fixture=()=>({state:{apps:{'own-fleet':{id:99,config:{FLEET_SECRET:'discard'},releases:{[spec.releaseCommit]:{id:55,services:{'next-pwa':{image:ref,environment:{INHERITED_SECRET:'discard'}}}}}}}},config:{applicationId:99,deviceType:'generic-amd64',apiKey:'test-provisioning-key'},repositories:{Repositories:{'omat-kiosk':{[template.imageTag]:template.imageId}}}});
test('personalization maps verified cached layers to the new fleet release and removes inherited settings',()=>{const f=fixture(),r=personalizeState(f.state,f.config,f.repositories,spec,{KIOSK_URL:spec.kioskUrl},template);assert.equal(r.repositories.Repositories[ref.split('@')[0]][ref],template.imageId);assert.deepEqual(r.state.apps['own-fleet'].config,{});assert.deepEqual(r.state.apps['own-fleet'].releases[spec.releaseCommit].services['next-pwa'].environment,{KIOSK_URL:spec.kioskUrl});assert.equal(r.config.installer.target_devices,'nvme0n1');assert.equal(r.config.os.kernel.extraFirmwareVol,'extra-firmware');});
test('foreign credentials, registered device identities, wrong releases and substituted templates fail closed',()=>{
 for(const change of [{applicationId:100},{uuid:'existing-device'},{deviceApiKey:'device-key'},{developmentMode:true},{apiKey:''}]){const f=fixture();assert.throws(()=>personalizeState(f.state,{...f.config,...change},f.repositories,spec,{},template));}
 const f=fixture();assert.throws(()=>personalizeState(f.state,f.config,f.repositories,{...spec,releaseId:56},{},template));assert.throws(()=>personalizeState(f.state,f.config,f.repositories,spec,{}, {...template,imageId:'sha256:'+'f'.repeat(64)}));
});

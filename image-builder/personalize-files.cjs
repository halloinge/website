/* eslint-disable @typescript-eslint/no-require-imports -- Offline image tool. */
const fs=require('node:fs');
const {personalizeState}=require('./personalize-state.cjs');
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const spec=read('/work/job-spec.json'), template=read('/template/manifest.json');
const data='/mnt/targetdata', repo=data+'/docker/image/overlay2/repositories.json';
const current=read('/mnt/flashboot/config.json');
if(current.apiKey || current.applicationId || current.uuid || current.deviceId) throw Error('Template is not neutral');
if(Object.keys(read(data+'/apps.json').apps).length) throw Error('Template already has an account');
const result=personalizeState(read('/work/target-state.json'),read('/work/config.json'),read(repo),spec,read('/assets/environment.json'),template);
const settings=data+'/docker/volumes/';
if(!fs.existsSync(settings+'0_settings/_data/hardware') || fs.existsSync(settings+spec.fleetId+'_settings'))throw Error('Unexpected template volume');
fs.renameSync(settings+'0_settings',settings+spec.fleetId+'_settings');
fs.writeFileSync(repo,JSON.stringify(result.repositories));
fs.writeFileSync(data+'/apps.json',JSON.stringify(result.state));
fs.writeFileSync('/mnt/flashboot/config.json',JSON.stringify(result.config));
const inner={...result.config};delete inner.installer;
fs.writeFileSync('/mnt/targetboot/config.json',JSON.stringify(inner));
fs.writeFileSync('/mnt/outer/etc/resin-device-pinning.conf','RELEASE_ID='+spec.releaseId+'\n');
// Read back identities without printing provisioning credentials.
if(read('/mnt/flashboot/config.json').applicationId!==spec.fleetId || read('/mnt/targetboot/config.json').applicationId!==spec.fleetId) throw Error('Config readback failed');
if(read(repo).Repositories[Object.values(Object.values(Object.values(result.state.apps)[0].releases)[0].services)[0].image.split('@')[0]]===undefined)throw Error('Image alias missing');
console.log('Personal fleet configuration and cached software alias verified');

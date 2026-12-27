// One-time operator build: public OS media + a locally built kiosk image.
// No Balena key/account is used. Refuses existing destinations.
import fs from 'node:fs/promises';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {cloneTemplate} from '../lib/image-builder/prebuilt.ts';
import {createHash} from 'node:crypto';
const [base,assets,destination,imageTag]=process.argv.slice(2);
if(![base,assets,destination].every(x=>x && path.isAbsolute(x)) || !/^omat-kiosk:[a-f0-9]{16,64}$/.test(imageTag||''))throw Error('Usage: node prepare-template.mjs ABSOLUTE_PRISTINE_OS ABSOLUTE_ASSETS ABSOLUTE_NEW_DESTINATION omat-kiosk:VERSION_HASH');
await fs.mkdir(destination,{mode:0o700});
async function run(command,args,capture=false){return new Promise((resolve,reject)=>{let output='';const p=spawn(command,args,{stdio:capture?['ignore','pipe','inherit']:'inherit'});if(capture)p.stdout.on('data',d=>{output+=d;});p.on('error',reject);p.on('close',code=>code===0?resolve(output):reject(Error(`${command} failed (${code})`)));});}
const info=JSON.parse(await run('docker',['image','inspect',imageTag],true))[0];if(info.Architecture!=='amd64')throw Error('Kiosk must be amd64');
const archive=path.join(destination,'kiosk.tar');
await run('docker',['save','--output',archive,imageTag]);await run('gzip',['-1',archive]);
await fs.writeFile(archive+'.gz.json',JSON.stringify({imageId:info.Id,imageTag}));
await cloneTemplate(base,path.join(destination,'installer.img')); 
await run('docker',['build','-f','image-builder/Dockerfile.template','-t','omat-template-tools:18.0.5','.']);
await run('docker',['run','--rm','--privileged','--network','none','--mount',`type=bind,src=${destination},dst=/work`,'omat-template-tools:18.0.5','seed','/work/installer.img','/work/kiosk.tar.gz',imageTag]);
await run('docker',['run','--rm','--privileged','--network','none','--read-only','--tmpfs','/tmp','--tmpfs','/mnt','-e','IMAGE_BUILDER_MODE=prepare','--mount',`type=bind,src=${destination},dst=/work`,'--mount',`type=bind,src=${assets},dst=/assets,readonly`,process.env.IMAGE_BUILDER_TOOLS_IMAGE||'omat-image-tools:builder-v2']);
await run('python3',['image-builder/sparsify.py',path.join(destination,'installer.img')]);
const assetDigest=createHash('sha256').update(await fs.readFile(path.join(assets,'manifest.json'))).digest('hex');
await run(process.execPath,['image-builder/finalize-template.ts',destination,assetDigest,archive+'.gz.json']);
console.log('Prepared account-neutral template. Install its digest in worker configuration.');

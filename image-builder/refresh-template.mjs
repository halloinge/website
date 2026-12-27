// Operator-only refresh: a verified neutral template plus a verified local image.
import fs from 'node:fs/promises';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {pipeline} from 'node:stream/promises';
import {createWriteStream} from 'node:fs';
import {createGzip} from 'node:zlib';
import {createHash} from 'node:crypto';
import {cloneTemplate,loadPrebuilt} from '../lib/image-builder/prebuilt.ts';
const [base,assets,destination,imageTag]=process.argv.slice(2);
if(![base,assets,destination].every(x=>x && path.isAbsolute(x)) || !/^omat-kiosk:[a-f0-9]{16,64}$/.test(imageTag||''))throw Error('Usage: refresh-template.mjs ABSOLUTE_NEUTRAL_TEMPLATE ABSOLUTE_ASSETS ABSOLUTE_NEW_DESTINATION omat-kiosk:VERSION_HASH');
const previous=await loadPrebuilt(base,process.env.IMAGE_BUILDER_PREBUILT_SHA256||'',process.env.IMAGE_BUILDER_ASSET_MANIFEST_SHA256||'');
async function run(command,args,capture=false){return new Promise((resolve,reject)=>{let output='';const p=spawn(command,args,{stdio:capture?['ignore','pipe','inherit']:'inherit'});if(capture)p.stdout.on('data',d=>{output+=d;});p.on('error',reject);p.on('close',code=>code===0?resolve(output):reject(Error(`${command} failed (${code})`)));});}
const info=JSON.parse(await run('docker',['image','inspect',imageTag],true))[0];
if(info.Architecture!=='amd64' || info.Id===previous.imageId)throw Error('Expected a new amd64 kiosk image');
await fs.mkdir(destination,{mode:0o700});
const archive=path.join(destination,'kiosk.tar.gz');
const exporting=spawn('docker',['save',imageTag],{stdio:['ignore','pipe','inherit']});
const exported=new Promise((resolve,reject)=>{exporting.on('error',reject);exporting.on('close',code=>code===0?resolve():reject(Error(`docker save failed (${code})`)));});
await Promise.all([pipeline(exporting.stdout,createGzip({level:1}),createWriteStream(archive,{flags:'wx',mode:0o600})),exported]);
await fs.writeFile(archive+'.json',JSON.stringify({imageId:info.Id,imageTag}));
await cloneTemplate(path.join(base,'installer.img'),path.join(destination,'installer.img'));
await run('docker',['run','--rm','--privileged','--network','none','--mount',`type=bind,src=${destination},dst=/work`,'--mount',`type=bind,src=${base},dst=/baseline,readonly`,'--mount',`type=bind,src=${path.resolve('image-builder/refresh-template.py')},dst=/refresh.py,readonly`,'--entrypoint','python3','omat-template-tools:18.0.5','/refresh.py']);
console.log('Kiosk refreshed. Verify the template before finalizing its compression cache and activating it.');
const assetDigest=createHash('sha256').update(await fs.readFile(path.join(assets,'manifest.json'))).digest('hex');
await fs.writeFile(path.join(destination,'pending-metadata.json'),JSON.stringify({assetDigest,imageId:info.Id,imageTag}));

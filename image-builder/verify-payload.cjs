/* eslint-disable @typescript-eslint/no-require-imports -- Runs as CommonJS with the existing kiosk verification modules inside the image-tools container. */
const fs=require('node:fs/promises');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const base='/assets/kiosk/balena';
const host={arch:'x64',vendor:'Dell Inc.',product:'Latitude 7320 Detachable',kernel:'6.18.48-yocto-standard'};
(async()=>{
  if (process.argv[2] === '--state') {
    const file=process.argv[3];
    const spec=JSON.parse(await fs.readFile(process.argv[4]));
    const state=JSON.parse(await fs.readFile(file));
    const environment=JSON.parse(await fs.readFile('/assets/environment.json'));
    require('./sanitize-state.cjs').sanitizeState(state,spec,environment);
    await fs.writeFile(file,JSON.stringify(state));
    console.log('Fleet, release, service and HTTPS kiosk configuration verified');
    return;
  }
  const [hardware,firmware]=process.argv.slice(2);
  for(const type of ['camera','audio']){
    const api=require(`${base}/${type}-modules.cjs`);
    const dir=path.join(hardware,type);
    const manifest=JSON.parse(await fs.readFile(path.join(dir,'manifest.json')));
    const entries=api.validateManifest(manifest,host);
    for(const entry of entries.values()){
      const file=path.join(dir,entry.file);
      if(api.digest(await fs.readFile(file))!==entry.sha256)throw Error(`Hash mismatch: ${file}`);
      if(execFileSync('modinfo',['-F','vermagic',file],{encoding:'utf8'}).split(/\s/)[0]!==host.kernel)throw Error(`Kernel mismatch: ${file}`);
    }
    console.log(`${type}: ${entries.size} modules verified`);
  }
  const intel=require(`${base}/camera-intel.cjs`);
  await intel.verify(path.join(hardware,'intel-camera'),host);
  if(!await intel.hasRearProfile(path.join(hardware,'intel-camera'),host))throw Error('Rear profile missing');
  for(const file of ['intel/sof/sof-tgl.ri','intel/sof-tplg/sof-tgl-rt711-l0-rt1316-l1-mono-rt714-l3.tplg','intel/ipu/ipu6_fw.bin.xz']){
    const actual=await fs.readFile(path.join(firmware,file));
    const expected=await fs.readFile(path.join('/assets/payload/firmware',file));
    if(!actual.equals(expected))throw Error(`Firmware mismatch: ${file}`);
  }
  console.log('Both Intel camera profiles and all three firmware files verified');
})().catch(error=>{console.error(error);process.exitCode=1;});

// Operator-only: package already verified hardware and kiosk sources, no account data.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
const [repo, payload, destination] = process.argv.slice(2).map(p => path.resolve(p));
await fs.mkdir(destination, { mode: 0o700 }); // Refuse to overwrite existing assets.
await fs.cp(path.join(repo, 'deviceapp/electron'), path.join(destination, 'kiosk'), { recursive: true, filter: source => !source.split(path.sep).some(p => ['node_modules', '.git', 'release', '.npmrc'].includes(p) || p.startsWith('.env')) });
await fs.cp(payload, path.join(destination, 'payload'), { recursive: true });
const environment={KIOSK_URL:'https://omat.wirewire.de/',BALENA_KIOSK:'1',CELLULAR_FALLBACK:'1',KIOSK_DEBUG_GUI:'1',KIOSK_REMOTE_MODE:'off',AVATARMEDIKI_KIOSK:'true',ELECTRON_USER_DATA_DIR:'/data/electron',DBUS_SYSTEM_BUS_ADDRESS:'unix:path=/host/run/dbus/system_bus_socket',PULSE_SERVER:'unix:/run/pulse/native',DISPLAY:':0',UDEV:'1'};
await fs.writeFile(path.join(destination,'environment.json'),JSON.stringify(environment,null,2));
const files={};
async function walk(dir) { for(const entry of await fs.readdir(dir,{withFileTypes:true})) { const name=path.join(dir,entry.name); if(entry.isDirectory()) await walk(name); else if(entry.isFile()) files[path.relative(destination,name)]=createHash('sha256').update(await fs.readFile(name)).digest('hex'); else throw Error('Symlinks are not allowed in image assets'); } }
await walk(destination);
const manifest=JSON.stringify({deviceType:'generic-amd64',osVersion:'8.0.9+rev1',kernel:'6.18.48-yocto-standard',files},null,2)+'\n';
await fs.writeFile(path.join(destination,'manifest.json'),manifest,{mode:0o600});
console.log('IMAGE_BUILDER_ASSET_MANIFEST_SHA256='+createHash('sha256').update(manifest).digest('hex'));

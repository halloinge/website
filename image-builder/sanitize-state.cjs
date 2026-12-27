// Balena Supervisor v3 state uses service names as object keys.
function sanitizeState(state, spec, environment) {
  const apps=Object.values(state.apps || {});
  if(apps.length!==1 || apps[0].id!==spec.fleetId || state.pinDevice!==true) throw Error('Wrong preloaded fleet');
  const releases=Object.entries(apps[0].releases || {});
  if(releases.length!==1 || releases[0][0]!==spec.releaseCommit || releases[0][1].id!==spec.releaseId) throw Error('Wrong preloaded release');
  const services=Object.entries(releases[0][1].services || {});
  if(services.length!==1 || services[0][0]!=='next-pwa') throw Error('Wrong preloaded service');
  if(new URL(spec.kioskUrl).protocol!=='https:') throw Error('HTTPS is required');
  services[0][1].environment={...environment,KIOSK_URL:spec.kioskUrl};
  return state;
}
module.exports={sanitizeState};

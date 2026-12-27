/* eslint-disable @typescript-eslint/no-require-imports -- Offline image tool. */
const {sanitizeState}=require('./sanitize-state.cjs');
function personalizeState(state, config, repositories, spec, environment, template) {
  if(config.applicationId !== spec.fleetId || config.deviceType !== 'generic-amd64' || !config.apiKey || config.uuid || config.deviceId || config.deviceApiKey || config.developmentMode === true) throw Error('Invalid personal provisioning configuration');
  // Only documented fleet-state fields survive; never copy cloud device settings.
  const result=sanitizeState({apps:state.apps,pinDevice:true},spec,environment);
  const app=Object.values(result.apps)[0]; app.config={};
  const service=Object.values(Object.values(app.releases)[0].services)[0];
  if(!/^registry2?\.balena-cloud\.com\/v2\/[a-f0-9]+@sha256:[a-f0-9]{64}$/.test(service.image)) throw Error('Unexpected release image');
  const neutral=repositories.Repositories?.[template.imageTag.split(':')[0]];
  if(neutral?.[template.imageTag]!==template.imageId) throw Error('Template image identity mismatch');
  const repository=service.image.split('@')[0];
  repositories.Repositories[repository]={[service.image]:template.imageId};
  config.country='DE'; config.installer={target_devices:'nvme0n1'};
  config.os={...(config.os||{}),kernel:{...(config.os?.kernel||{}),extraFirmwareVol:'extra-firmware'}};
  return {state:result,config,repositories};
}
module.exports={personalizeState};

export const docsOrigin = 'https://docs.halloinge.com';
export const websiteOrigin = 'https://halloinge.com';

export function productOrigin(host: string) {
  return /^docs\.localhost(:\d+)?$/.test(host) ? 'http://' + host.slice('docs.'.length) : websiteOrigin;
}

export function isDocsHost(host: string) {
  return host === 'docs.halloinge.com' || host === 'docs.localhost';
}

/** Map the former /docs prefix to the root of the docs host. */
export function docsPath(pathname: string) {
  if (pathname === '/docs') return '/';
  if (pathname.startsWith('/docs/')) return pathname.slice('/docs'.length);
}

/** These guides moved to the product website. Their section IDs still work. */
export function helpPath(pathname: string) {
  if (pathname === '/hilfe' || pathname.startsWith('/hilfe/')) return pathname;
  if (pathname === '/fragen' || pathname === '/guides') return '/hilfe';
  if (pathname === '/getting-started') return '/hilfe/getting-started';
  if (/^\/guides\/(family-setup|troubleshooting|puck-medication)$/.test(pathname)) {
    return pathname.replace('/guides/', '/hilfe/');
  }
}

const helpAnchors = new Map([
  ['#fragen', '#fragen'],
  ['#frequently-asked-questions', '#fragen'],
  ['#everyday-guides', '#anleitungen'],
  ['#find-your-starting-point', '#anleitungen'],
  ['#do-i-need-a-specific-tablet', '#geraete'],
  ['#can-family-members-help-remotely', '#anmelden'],
  ['#is-everything-hosted-on-my-own-server', '#speicherort'],
  ['#where-are-device-specific-setup-instructions', '#anleitungen'],
  ['#can-i-connect-a-medication-dispenser', '#puck'],
]);

export function helpAnchor(hash: string) {
  return helpAnchors.get(hash);
}

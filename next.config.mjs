import { createMDX } from 'fumadocs-mdx/next';
const withMDX = createMDX();
const site = 'https://halloinge.com';
function redirectHost(subdomain, source, destination) {
  return {
    source,
    has: [{ type: 'host', value: `${subdomain}\\.halloinge\\.com` }],
    destination: site + destination,
    permanent: true,
  };
}
export default withMDX({
  output: 'standalone',
  outputFileTracingExcludes: {
    '/*': ['./.env*', './output/**/*', './image-builder/private/**/*', './image-builder/.env*'],
  },
  reactStrictMode: true,
  serverExternalPackages: ['balena-sdk'],
  async redirects() {
    return [
      redirectHost('www', '/:path*', '/:path*'),
      ...['docs', 'apps'].flatMap(section => [
        redirectHost(section, `/${section}/:path*`, `/${section}/:path*`),
        redirectHost(section, '/:path*', `/${section}/:path*`),
      ]),
    ];
  },
  // Resolve /de internally so the language headers from proxy.ts survive
  // even when Next normalizes the development host from 127.0.0.1 to localhost.
  async rewrites() {
    return [{ source: '/de/:path([^/.]+)*', destination: '/:path*' }];
  },
});

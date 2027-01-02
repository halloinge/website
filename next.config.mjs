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
      redirectHost('apps', '/apps/:path*', '/apps/:path*'),
      redirectHost('apps', '/:path*', '/apps/:path*'),
    ];
  },
  // Route internally without changing the origin to the standalone server's
  // container address. /api is a docs section, /api/search is a route handler.
  async rewrites() {
    return {
      beforeFiles: [{
        source: '/:path((?!_next/|api/(?:search|downloads|image-builder)(?:/|$))[^.]*)',
        has: [{ type: 'host', value: 'docs\\.(?:halloinge\\.com|localhost)' }],
        destination: '/docs/:path',
      }],
      afterFiles: [{ source: '/de/:path([^/.]+)*', destination: '/:path*' }],
    };
  },
});

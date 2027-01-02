import { NextResponse, type NextRequest } from 'next/server';
import { docsOrigin, docsPath, helpPath, isDocsHost, websiteOrigin } from './lib/docs-routing';
import { languageFromPath, stripLanguage } from './lib/i18n-routing';

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const host = request.headers.get('host')?.toLowerCase().split(':')[0] ?? '';
  const docs = isDocsHost(host);
  const internalPath = stripLanguage(pathname);
  const legacyPath = docsPath(internalPath);

  // Traefik forwards the public host, but the standalone URL can be internal.
  const path = legacyPath ?? internalPath;
  const help = (legacyPath || docs) ? helpPath(path) : undefined;
  if (help || legacyPath || (docs && internalPath !== pathname)) {
    const target = new URL(help ? websiteOrigin : docsOrigin);
    if (['localhost', '127.0.0.1', 'docs.localhost', 'www.localhost'].includes(host)) {
      target.protocol = request.nextUrl.protocol;
      // Next turns redirects to its standalone hostname (localhost) into
      // relative links. Keep the two preview hosts distinct across redirects.
      target.hostname = help ? (docs ? 'www.localhost' : host) : 'docs.localhost';
      target.port = request.nextUrl.port;
    }
    target.pathname = help ? (languageFromPath(pathname) === 'de' ? '/de' : '') + help : path;
    target.search = search;
    return NextResponse.redirect(target, 308);
  }

  if (/^\/en(?:\/|$)/.test(pathname)) {
    const target = host === 'halloinge.com' ? new URL(websiteOrigin) : new URL(request.url);
    target.pathname = internalPath;
    target.search = search;
    return NextResponse.redirect(target, 308);
  }

  const headers = new Headers(request.headers);
  headers.set('x-omat-language', languageFromPath(pathname));
  headers.set('x-omat-pathname', internalPath);
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] };

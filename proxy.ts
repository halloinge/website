import { NextResponse, type NextRequest } from 'next/server';
import { languageFromPath, stripLanguage } from './lib/i18n-routing';

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const url = request.nextUrl.clone();
  // The standalone server sees its internal container address behind Traefik.
  if (request.headers.get('host')?.toLowerCase().split(':')[0] === 'halloinge.com') {
    url.protocol = 'https:';
    url.hostname = 'halloinge.com';
    url.port = '';
  }
  // English has no prefix. Retain old /en links as permanent redirects.
  if (/^\/en(?:\/|$)/.test(pathname)) {
    url.pathname = stripLanguage(pathname);
    return NextResponse.redirect(url, 308);
  }
  const language = languageFromPath(pathname);
  const internalPath = stripLanguage(pathname);
  if (language === 'de' && /^\/docs(?:\/|$)/.test(internalPath)) {
    url.pathname = internalPath;
    return NextResponse.redirect(url, 308);
  }
  const headers = new Headers(request.headers);
  headers.set('x-omat-language', language);
  headers.set('x-omat-pathname', internalPath);
  return NextResponse.next({ request: { headers } });
}
export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] };

import { docsOrigin, docsPath, helpAnchor, helpPath, websiteOrigin } from './docs-routing.ts';

export type Language = 'en' | 'de';

export function languageFromPath(pathname: string): Language {
  return /^\/de(?:\/|$)/.test(pathname) ? 'de' : 'en';
}

export function stripLanguage(pathname: string) {
  return pathname.replace(/^\/(?:de|en)(?=\/|$)/, '') || '/';
}

/** Call after localization, so legacy docs links to product help stay internal. */
export function opensInNewTab(href: string, origin = websiteOrigin) {
  if (/^(?:https?:)?\/\//i.test(href)) {
    try {
      return new URL(href, origin).origin !== origin;
    } catch {
      return false;
    }
  }
  // The docs redirect to a subdomain in development. The design guide is a separate resource.
  return origin === websiteOrigin && /^\/(?:de\/|en\/)?(?:docs|designsystem)(?:[/?#]|$)/.test(href);
}

/** Only pages on the product website have a German version. */
export function localizedHref(href: string, language: Language): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const separator = href.search(/[?#]/);
  const path = separator < 0 ? href : href.slice(0, separator);
  const suffix = separator < 0 ? '' : href.slice(separator);
  const pathname = stripLanguage(path);
  const documentation = docsPath(pathname);
  if (documentation) {
    const prefix = language === 'de' ? '/de' : '';
    const help = helpPath(documentation);
    if (help) return prefix + help + suffix;
    if (documentation === '/' && suffix.includes('#')) {
      const hash = suffix.indexOf('#');
      const anchor = helpAnchor(suffix.slice(hash));
      if (anchor) return prefix + '/hilfe' + suffix.slice(0, hash) + anchor;
    }
    return (process.env.NODE_ENV === 'development' ? pathname : docsOrigin + documentation) + suffix;
  }
  if (/^\/(?:api|_next)(?:\/|$)/.test(pathname) || /\.[^/]+$/.test(pathname)) return pathname + suffix;
  return (language === 'de' ? `/de${pathname === '/' ? '' : pathname}` : pathname) + suffix;
}

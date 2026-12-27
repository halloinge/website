export type Language = 'en' | 'de';

export function languageFromPath(pathname: string): Language {
  return /^\/de(?:\/|$)/.test(pathname) ? 'de' : 'en';
}

export function stripLanguage(pathname: string) {
  return pathname.replace(/^\/(?:de|en)(?=\/|$)/, '') || '/';
}

/** Keep assets, APIs, external URLs and the English-only docs unchanged. */
export function localizedHref(href: string, language: Language): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const separator = href.search(/[?#]/);
  const path = separator < 0 ? href : href.slice(0, separator);
  const suffix = separator < 0 ? '' : href.slice(separator);
  const pathname = stripLanguage(path);
  if (/^\/(?:docs|api|_next)(?:\/|$)/.test(pathname) || /\.[^/]+$/.test(pathname)) return pathname + suffix;
  return (language === 'de' ? `/de${pathname === '/' ? '' : pathname}` : pathname) + suffix;
}

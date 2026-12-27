import 'server-only';
import { cache } from 'react';
import { headers } from 'next/headers';
import { createInstance } from 'i18next';
import de from '@/locales/de.json';
import en from '@/locales/en.json';
import { localizedHref } from './i18n-routing';

export const getTranslation = cache(async () => {
  const language = (await headers()).get('x-omat-language') === 'de' ? 'de' : 'en';
  const instance = createInstance();
  await instance.init({ lng: language, fallbackLng: 'en', resources: { de: { translation: de }, en: { translation: en } }, keySeparator: false, nsSeparator: false, interpolation: { escapeValue: false } });
  return { i18n: instance, t: instance.getFixedT(language), language, href: (path: string) => localizedHref(path, language) };
});

/** Metadata follows the same dictionaries and canonical routes as page content. */
export async function pageMetadata(source: import('next').Metadata): Promise<import('next').Metadata> {
  const { t, href } = await getTranslation();
  const pathname = (await headers()).get('x-omat-pathname') || '/';
  return {
    ...source,
    ...(typeof source.title === 'string' ? { title: t(source.title) } : {}),
    ...(source.description ? { description: t(source.description) } : {}),
    alternates: { canonical: href(pathname), languages: { en: localizedHref(pathname, 'en'), de: localizedHref(pathname, 'de'), 'x-default': localizedHref(pathname, 'en') } },
  };
}

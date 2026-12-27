'use client';
import { createInstance } from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import { useState } from 'react';
import de from '@/locales/de.json';
import en from '@/locales/en.json';
export default function I18nProvider({ language, children }: { language: 'de' | 'en'; children: React.ReactNode }) {
  const [instance] = useState(() => {
    const i18n = createInstance();
    void i18n.use(initReactI18next).init({ lng: language, fallbackLng: 'en', supportedLngs: ['de', 'en'], resources: { de: { translation: de }, en: { translation: en } }, initAsync: false, keySeparator: false, nsSeparator: false, interpolation: { escapeValue: false }, react: { useSuspense: false } });
    return i18n;
  });
  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}

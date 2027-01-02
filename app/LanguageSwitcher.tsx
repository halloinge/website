'use client';
import { useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { localizedHref } from '@/lib/i18n-routing';

function subscribe(callback: () => void) {
  window.addEventListener('popstate', callback);
  window.addEventListener('hashchange', callback);
  return () => {
    window.removeEventListener('popstate', callback);
    window.removeEventListener('hashchange', callback);
  };
}
const currentUrl = () => window.location.pathname + window.location.search + window.location.hash;

export default function LanguageSwitcher({ onNavigate, compact }: { onNavigate: () => void; compact?: boolean }) {
  const pathname = usePathname();
  const { t, i18n } = useTranslation();
  const url = useSyncExternalStore(subscribe, currentUrl, () => pathname);
  return <div className={compact ? "language-shortcut" : "language-switch"} role="group" aria-label={t('Sprache wählen')}>
    {(['de', 'en'] as const).filter(language => !compact || language !== i18n.language).map(language => (
      <a key={language} href={localizedHref(url, language)} lang={language} hrefLang={language}
        aria-label={language === 'de' ? 'Deutsch' : 'English'}
        aria-current={i18n.language === language ? 'page' : undefined}
        onClick={event => { event.currentTarget.href = localizedHref(currentUrl(), language); onNavigate(); }}>{language.toUpperCase()}</a>
    ))}
  </div>;
}

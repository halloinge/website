import type { CSSProperties } from 'react';
import { designVariables } from '@/lib/design-system';
import type { Metadata } from 'next';
import { getTranslation } from '@/lib/i18n-server';
import SiteShell from './SiteShell';
import './globals.css';
export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslation();
  return {
    metadataBase: new URL('https://halloinge.com'),
    title: { default: t('Hallo Inge – Das offene Senioren-Tablet'), template: '%s | Hallo Inge' },
    description: t('Informationen zu Hallo Inge: anpassbare Bedienung, Funktionen, geeignete Geräte, Begleitung durch Angehörige und eigener Betrieb.'),
  };
}
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { language } = await getTranslation();
  return <html style={designVariables as CSSProperties} lang={language} data-scroll-behavior="smooth"><body id="top"><SiteShell>{children}</SiteShell></body></html>;
}

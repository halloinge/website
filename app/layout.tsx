import type { CSSProperties } from 'react';
import { designVariables } from '@/lib/design-system';
import type { Metadata } from 'next';
import { getTranslation } from '@/lib/i18n-server';
import { headers } from 'next/headers';
import { isDocsHost, websiteOrigin } from '@/lib/docs-routing';
import SiteShell from './SiteShell';
import './globals.css';
export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslation();
  return {
    metadataBase: new URL(websiteOrigin),
    title: { default: t('Hallo Inge – Das offene Senioren-Tablet'), template: '%s | Hallo Inge' },
    description: t('Informationen zu Hallo Inge: anpassbare Bedienung, Funktionen, geeignete Geräte, Begleitung durch Angehörige und eigener Betrieb.'),
  };
}
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { language } = await getTranslation();
  const host = (await headers()).get('host')?.toLowerCase().split(':')[0] ?? '';
  return (
    <html style={designVariables as CSSProperties} lang={language} data-scroll-behavior="smooth">
      <body id="top">{isDocsHost(host) ? children : <SiteShell>{children}</SiteShell>}</body>
    </html>
  );
}

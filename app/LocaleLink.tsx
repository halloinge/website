'use client';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import type { ComponentProps } from 'react';
import { localizedHref, opensInNewTab } from '@/lib/i18n-routing';
import ChevronArrow from './components/ChevronArrow';
import { ExternalLinkIcon, newTabProps } from './components/ExternalLink';

type Props = ComponentProps<typeof Link> & {
  /** Cards with an arrow inside their heading render it in that slot. */
  arrow?: 'text' | 'button' | 'nested';
};

export default function LocaleLink({ href, children, arrow, ...props }: Props) {
  const { i18n } = useTranslation();
  const language = i18n.language === 'de' ? 'de' : 'en';
  const localized = typeof href === 'string' ? localizedHref(href, language) : { ...href, pathname: localizedHref(href.pathname ?? '/', language) };
  const external = opensInNewTab(typeof localized === 'string' ? localized : localized.pathname);
  return (
    <Link {...props} href={localized} {...(external && newTabProps)}>
      {children}
      {arrow !== 'nested' && (external ? <ExternalLinkIcon /> : arrow && <ChevronArrow variant={arrow} />)}
    </Link>
  );
}

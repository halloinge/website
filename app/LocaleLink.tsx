'use client';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import type { ComponentProps } from 'react';
import { localizedHref } from '@/lib/i18n-routing';

export default function LocaleLink({ href, ...props }: ComponentProps<typeof Link>) {
  const { i18n } = useTranslation();
  const language = i18n.language === 'de' ? 'de' : 'en';
  const localized = typeof href === 'string' ? localizedHref(href, language) : { ...href, pathname: localizedHref(href.pathname ?? '/', language) };
  return <Link {...props} href={localized} />;
}

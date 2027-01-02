import type { ComponentProps } from 'react';
import { notFound } from 'next/navigation';
import Link from 'fumadocs-core/link';
import { DocsPage, DocsBody, DocsTitle, DocsDescription } from 'fumadocs-ui/page';
import defaultComponents from 'fumadocs-ui/mdx';
import { docsOrigin } from '@/lib/docs-routing';
import { opensInNewTab } from '@/lib/i18n-routing';
import ExternalLink from '@/app/components/ExternalLink';
import { source } from '@/lib/source';
import APIReference from '../APIReference';
import { DocsHero, ReferenceLinks } from '../DocsHome';
import { DocsCallout, LegacySoon, YoloNotice } from '../DocsCallout';

function DocsLink(props: ComponentProps<'a'>) {
  if (props.href && opensInNewTab(props.href, docsOrigin)) return <ExternalLink {...props} />;
  return <Link {...props} external={false} />;
}

const components = { ...defaultComponents, a: DocsLink, Callout: DocsCallout, LegacySoon, YoloNotice, APIReference, ReferenceLinks };

type PageProps = { params: Promise<{ slug?: string[] }> };

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();
  const Body = page.data.body;

  if (page.url === '/') {
    return (
      <DocsPage full className="docs-home" footer={{ enabled: false }} breadcrumb={{ enabled: false }}>
        <DocsHero description={page.data.description} />
        <DocsBody>
          <Body components={components} />
        </DocsBody>
      </DocsPage>
    );
  }

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <Body components={components} />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();
  return {
    title: page.url === '/' ? 'Developer documentation' : page.data.title,
    description: page.data.description,
    alternates: { canonical: docsOrigin + page.url },
  };
}

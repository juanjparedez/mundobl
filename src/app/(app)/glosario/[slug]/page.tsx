import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { DefinedTerm } from 'schema-dts';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { GlossaryTermDetail } from '@/components/glosario/GlossaryTermDetail/GlossaryTermDetail';
import { metaDescription } from '@/lib/content-metadata';
import { getPublishedGlossaryTermBySlug } from '@/lib/database';

export const revalidate = 86400;

export function generateStaticParams(): { slug: string }[] {
  return [];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

const loadTerm = cache(getPublishedGlossaryTermBySlug);

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await loadTerm(slug);
  if (!data) return {};

  const { term } = data;
  const translit = term.transliteration ? ` (${term.transliteration})` : '';
  const title = `${term.term}${translit} — Qué significa | Glosario BL/GL`;
  const description =
    metaDescription(term.meaning) ?? term.meaning.slice(0, 158);
  const canonical = `/glosario/${term.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      title,
      description,
      url: canonical,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function GlosarioTermPage({ params }: PageProps) {
  const { slug } = await params;
  const data = await loadTerm(slug);
  if (!data) notFound();

  const { term, relatedTerms, relatedSeries } = data;

  return (
    <>
      <JsonLd<DefinedTerm>
        data={{
          '@context': 'https://schema.org',
          '@type': 'DefinedTerm',
          name: term.term,
          ...(term.transliteration && { alternateName: term.transliteration }),
          description: term.meaning,
          termCode: term.slug,
          url: `https://mundobl.com.ar/glosario/${term.slug}`,
          inDefinedTermSet: {
            '@type': 'DefinedTermSet',
            name: 'Glosario Cultural BL & GL',
            url: 'https://mundobl.com.ar/glosario',
          },
        }}
      />
      <div className="glossary-term-page">
        <Breadcrumbs
          items={[
            { name: 'Inicio', href: '/' },
            { name: 'Glosario', href: '/glosario' },
            { name: term.term },
          ]}
        />
        <GlossaryTermDetail
          term={{
            id: term.id,
            slug: term.slug,
            term: term.term,
            transliteration: term.transliteration,
            country: term.country,
            category: term.category,
            meaning: term.meaning,
            context: term.context,
            commonMistake: term.commonMistake,
            examples: term.examples,
            sourceName: term.sourceName,
            sourceUrl: term.sourceUrl,
            tags: term.tags.map((t) => t.tag),
          }}
          relatedTerms={relatedTerms}
          relatedSeries={relatedSeries}
        />
      </div>
    </>
  );
}

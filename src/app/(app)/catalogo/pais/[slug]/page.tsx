import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { CollectionPage } from 'schema-dts';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { CatalogLandingView } from '@/components/catalogo/CatalogLandingView/CatalogLandingView';
import { findCountryLanding } from '@/lib/catalog-landings';
import { getCatalogLandingItems } from '@/lib/database';
import { getSeriesUrl } from '@/lib/slug';

export const revalidate = 21600;

export function generateStaticParams(): { slug: string }[] {
  return [];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const def = findCountryLanding(slug);
  if (!def) return {};

  const canonical = `/catalogo/pais/${def.slug}`;
  return {
    title: def.seoTitle,
    description: def.description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      title: `${def.seoTitle} | MundoBL`,
      description: def.description,
      url: canonical,
      siteName: 'MundoBL',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${def.seoTitle} | MundoBL`,
      description: def.description,
    },
  };
}

export default async function CountryLandingPage({ params }: PageProps) {
  const { slug } = await params;
  const def = findCountryLanding(slug);
  if (!def) notFound();

  const items = await getCatalogLandingItems({ kind: 'country', def });
  const currentPath = `/catalogo/pais/${def.slug}`;

  return (
    <>
      <JsonLd<CollectionPage>
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: def.h1,
          description: def.description,
          url: `https://mundobl.com.ar${currentPath}`,
          isPartOf: {
            '@type': 'WebSite',
            name: 'MundoBL',
            url: 'https://mundobl.com.ar',
          },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: items.length,
            itemListElement: items.slice(0, 30).map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: `https://mundobl.com.ar${getSeriesUrl(s.id, s.title)}`,
              name: s.title,
            })),
          },
        }}
      />
      <div className="catalog-landing-page">
        <Breadcrumbs
          items={[
            { name: 'Inicio', href: '/' },
            { name: 'Catálogo', href: '/catalogo' },
            { name: def.shortLabel },
          ]}
        />
        <CatalogLandingView
          h1={def.h1}
          intro={def.intro}
          catalogHref={def.catalogHref}
          countryCode={def.code}
          currentPath={currentPath}
          items={items}
        />
      </div>
    </>
  );
}

// 208 paginas cuyo contenido cambia solo al re-etiquetar series.
export const revalidate = 604800;
// Sin generateStaticParams, Next renderiza esta ruta en cada visita aunque
// tenga revalidate. Con la lista vacia, la primera visita la genera y las
// siguientes salen de la cache hasta el proximo revalidate.
export function generateStaticParams(): { id: string }[] {
  return [];
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs/Breadcrumbs';
import type { CollectionPage } from 'schema-dts';
import { getTagById } from '@/lib/database';
import { TagPageClient } from './TagPageClient';
import { getSeriesUrl } from '@/lib/slug';

interface TagPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const { id } = await params;
  const tagId = parseInt(id, 10);
  if (isNaN(tagId)) return {};

  const tag = await getTagById(tagId);
  if (!tag) return {};

  const seriesCount = tag.series.length;
  const description = `Series, películas y especiales con la etiqueta "${tag.name}". ${seriesCount} título${seriesCount === 1 ? '' : 's'} en MundoBL.`;

  return {
    title: `${tag.name} | Series BL con este tag (${seriesCount} título${seriesCount === 1 ? '' : 's'})`,
    description,
    robots: seriesCount >= 2 ? undefined : { index: false, follow: true },
    alternates: {
      canonical: `/tags/${tag.id}`,
    },
    openGraph: {
      title: tag.name,
      description,
      url: `/tags/${tag.id}`,
    },
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { id } = await params;
  const tagId = parseInt(id, 10);

  if (isNaN(tagId)) {
    notFound();
  }

  const tag = await getTagById(tagId);

  if (!tag) {
    notFound();
  }

  const seriesCount = tag.series.length;

  return (
    <>
      <JsonLd<CollectionPage>
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: `Series con tag "${tag.name}"`,
          description: `Series, películas y especiales con la etiqueta "${tag.name}". ${seriesCount} título${seriesCount === 1 ? '' : 's'} en MundoBL.`,
          url: `https://mundobl.com.ar/tags/${tag.id}`,
          isPartOf: {
            '@type': 'WebSite',
            name: 'MundoBL',
            url: 'https://mundobl.com.ar',
          },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: seriesCount,
            itemListElement: tag.series.slice(0, 20).map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: `https://mundobl.com.ar${getSeriesUrl(s.series.id, s.series.title)}`,
              name: s.series.title,
            })),
          },
        }}
      />
      <Breadcrumbs
        items={[
          { name: 'Inicio', href: '/' },
          { name: 'Tags', href: '/catalogo' },
          { name: tag.name },
        ]}
      />
      <TagPageClient tag={tag} />
    </>
  );
}

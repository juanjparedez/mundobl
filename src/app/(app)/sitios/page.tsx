import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/content-metadata';
import { prisma } from '@/lib/database';
import { JsonLd } from '@/components/seo/JsonLd';
import type { CollectionPage } from 'schema-dts';
import { SitiosPage } from './SitiosPage';

export const revalidate = 86400;

const SITIOS_DESCRIPTION =
  'Lista de sitios y plataformas recomendadas para ver series BL (Boys Love), GL y doramas asiáticos online.';

export const metadata: Metadata = pageMetadata({
  title: 'Sitios Recomendados para Ver Series BL',
  description: SITIOS_DESCRIPTION,
  path: '/sitios',
});

export default async function Sitios() {
  const sites = await prisma.recommendedSite.findMany({
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
  });

  return (
    <>
      <JsonLd<CollectionPage>
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Sitios Recomendados',
          description: SITIOS_DESCRIPTION,
          url: 'https://mundobl.com.ar/sitios',
          isPartOf: {
            '@type': 'WebSite',
            name: 'MundoBL',
            url: 'https://mundobl.com.ar',
          },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: sites.length,
            itemListElement: sites.slice(0, 30).map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: s.url,
              name: s.name,
            })),
          },
        }}
      />
      <SitiosPage sites={sites} />
    </>
  );
}

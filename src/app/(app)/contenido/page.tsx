import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/content-metadata';
import { prisma } from '@/lib/database';
import { ContenidoPage } from './ContenidoPage';

export const revalidate = 21600;

export const metadata: Metadata = pageMetadata({
  title: 'Contenido BL - Videos, Trailers y Clips',
  description:
    'Videos, trailers, clips y contenido embebido de series BL (Boys Love), GL y doramas asiáticos.',
  path: '/contenido',
});

export default async function Contenido() {
  const items = await prisma.embeddableContent.findMany({
    where: {
      OR: [
        { seriesId: null },
        {
          series: { visibility: 'VISIBLE', contentRating: { not: 'ADULT18' } },
        },
      ],
    },
    include: {
      series: { select: { id: true, title: true } },
    },
    orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
  });

  return <ContenidoPage items={items} />;
}

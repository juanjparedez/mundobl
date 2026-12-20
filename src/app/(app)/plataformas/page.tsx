import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/content-metadata';
import { unstable_cache } from 'next/cache';
import { getStreamingPlatforms } from '@/lib/database';
import { STREAMING_PLATFORMS_TAG } from '@/lib/revalidate-platforms';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs/Breadcrumbs';
import { PlataformasClient } from './PlataformasClient';
import './plataformas.css';

export const metadata: Metadata = pageMetadata({
  title: 'Comparador de plataformas y precios para ver BL y GL',
  description:
    'Guía de plataformas para ver BL con precios de referencia, fecha de consulta, alcance regional y enlaces a fuentes oficiales. Verificá las condiciones antes de contratar.',
  path: '/plataformas',
});

export const revalidate = 21600;

// Tageado: cada cambio desde /admin/plataformas lo vacia al instante.
const getPlatformsCached = unstable_cache(
  getStreamingPlatforms,
  ['streaming-platforms-v1'],
  { revalidate: 21600, tags: [STREAMING_PLATFORMS_TAG] }
);

export default async function PlataformasPage() {
  const platforms = await getPlatformsCached();
  return (
    <>
      <div className="plataformas-page">
        <Breadcrumbs
          items={[
            { name: 'Inicio', href: '/' },
            { name: 'Comparador de Plataformas' },
          ]}
        />
        <PlataformasClient platforms={platforms} />
      </div>
    </>
  );
}

export const revalidate = 900;

import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/content-metadata';
import { getPublicStats } from '@/lib/public-stats';
import { PublicStatsClient } from './PublicStatsClient';

export const metadata: Metadata = pageMetadata({
  title: 'Estadísticas globales',
  description: 'Métricas anónimas y agregadas de actividad en MundoBL.',
  path: '/estadisticas',
});

// Antes esta pagina era un shell client-side: PublicStatsClient pedia
// /api/stats/public recien en un useEffect tras el mount, asi que el primer
// render siempre era un loader vacio en una pagina de datos 100% publicos y
// agregados (nada personalizado por usuario). Ahora el server component
// calcula las stats una sola vez (getPublicStats(), compartido con la ruta
// de API) y la pagina se sirve como HTML estatico con ISR de 15 minutos:
// con una hora la seccion de actividad reciente se veia congelada; cada
// regeneracion corre consultas agregadas y cuenta en el plan de Vercel.
export default async function EstadisticasPage() {
  const initialData = await getPublicStats();

  return (
    <>
      <PublicStatsClient initialData={initialData} />
    </>
  );
}

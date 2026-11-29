import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache';
import { withRegionalCache } from '@opennextjs/cloudflare/overrides/incremental-cache/regional-cache';
import doQueue from '@opennextjs/cloudflare/overrides/queue/do-queue';
import doShardedTagCache from '@opennextjs/cloudflare/overrides/tag-cache/do-sharded-tag-cache';

/**
 * Cache de Next en Cloudflare (https://opennext.js.org/cloudflare/caching):
 * - Paginas ISR en R2 (bucket mundobl-opennext-cache, ver wrangler.jsonc),
 *   con una copia en la Cache API del datacenter (`withRegionalCache`): un HIT
 *   no espera a R2. En Next 16 el tag cache se sigue consultando en cada HIT
 *   y la copia se refresca desde R2 en segundo plano, asi que revalidatePath
 *   al guardar una ficha sigue andando.
 * - `enableCacheInterception`: una pagina en cache se responde sin cargar
 *   Next (no hay PPR). Antes, un HIT tardaba ~0,9 s en `/` y ~1-1,8 s en
 *   `/catalogo` medido desde Argentina (28/11).
 * - Revalidacion por tiempo (`export const revalidate`) via la cola en un
 *   Durable Object: sin cola, una pagina vencida nunca se regenera.
 * - revalidatePath()/revalidateTag() (panel admin, crons) via el tag cache en
 *   Durable Objects. revalidatePath usa los tags "soft" de Next, asi que no se
 *   filtran.
 * Los Durable Objects los crea `wrangler deploy` solo: no hay nada que
 * provisionar a mano salvo el bucket de R2.
 */
export default defineCloudflareConfig({
  incrementalCache: withRegionalCache(r2IncrementalCache, {
    mode: 'long-lived',
  }),
  queue: doQueue,
  tagCache: doShardedTagCache({ baseShardSize: 4 }),
  enableCacheInterception: true,
});

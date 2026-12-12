import { revalidatePath, revalidateTag } from 'next/cache';

/** Tag del cache de datos de /plataformas. */
export const STREAMING_PLATFORMS_TAG = 'streaming-platforms';

/** Cada cambio del admin se ve al instante en /plataformas. */
export function revalidateStreamingPlatforms(): void {
  revalidateTag(STREAMING_PLATFORMS_TAG, { expire: 0 });
  revalidatePath('/plataformas');
}

import type { Metadata } from 'next';
import { loadLocaleMessages } from '@/i18n/messages';

/** Always generic, including for consented browsers: link-preview crawlers never receive adult previews. */
export async function adultMetadata(): Promise<Metadata> {
  const labels = (await loadLocaleMessages('es')).editorial;
  return {
    title: labels.adultTitle,
    description: labels.adultNotice,
    robots: { index: false, follow: false, noimageindex: true },
    openGraph: {
      title: labels.adultTitle,
      description: labels.adultNotice,
      images: [],
    },
  };
}

export const SITE_NAME = 'MundoBL';
export const SITE_TITLE = 'MundoBL - Catálogo de Series BL';
export const SITE_DESCRIPTION =
  'Series BL y GL de Tailandia, Corea, Japón y más: fichas, seguimiento, estrenos de la semana y episodios para ver desde canales oficiales.';

export const DEFAULT_SOCIAL_IMAGE = {
  url: '/images/og-image.png',
  width: 1200,
  height: 630,
  alt: SITE_TITLE,
} as const;

type SocialType = 'website' | 'article' | 'profile' | 'video.tv_show';

export interface SocialMetadataInput {
  /** Título tal cual se ve al compartir (sin « | MundoBL»: lo da og:site_name). */
  title: string;
  description: string;
  /** Ruta canónica, por ejemplo '/estrenos'. */
  path: string;
  /** Póster, foto o logo propio; sin uno va la imagen general del sitio. */
  image?: string | null;
  imageAlt?: string;
  type?: SocialType;
  publishedTime?: string;
}

/**
 * openGraph + twitter completos para una página.
 *
 * Next reemplaza el openGraph del layout entero cuando la página define el
 * suyo: un openGraph sin `images` deja la página sin imagen al compartir, y una
 * página sin openGraph se comparte con el título y la descripción de la home.
 * Por eso toda página pública arma los dos con esta función.
 */
export function socialMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  type = 'website',
  publishedTime,
}: SocialMetadataInput): Pick<Metadata, 'openGraph' | 'twitter'> {
  const images = image
    ? [{ url: image, alt: imageAlt ?? title }]
    : [DEFAULT_SOCIAL_IMAGE];
  return {
    openGraph: {
      type,
      locale: 'es_LA',
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      images,
      ...(publishedTime && { publishedTime }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: images.map((i) => i.url),
    },
  };
}

/** Título (el layout le suma « | MundoBL»), descripción, canonical y redes. */
export function pageMetadata(input: SocialMetadataInput): Metadata {
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: input.path },
    ...socialMetadata(input),
  };
}

/**
 * Texto libre (sinopsis, biografia) recortado para `<meta description>`.
 *
 * Google muestra ~155-160 caracteres: se corta en el ultimo espacio antes del
 * limite y se agrega "…" para no dejar una palabra partida. Devuelve null si
 * no hay texto util, para que el llamador use su descripcion de respaldo.
 */
export function metaDescription(
  text: string | null | undefined,
  max = 158
): string | null {
  const clean = text?.replace(/\s+/g, ' ').trim();
  if (!clean) return null;
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const base = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${base.replace(/[\s.,;:—-]+$/, '')}…`;
}

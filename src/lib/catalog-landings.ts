export interface CountryLandingDef {
  slug: string;
  code: string;
  countryNames: readonly string[];
  catalogHref: string;
  shortLabel: string;
  seoTitle: string;
  h1: string;
  description: string;
  intro: string;
}

export type CollectionLandingKind =
  | { kind: 'type'; contentType: string }
  | { kind: 'gl' }
  | { kind: 'watchable' }
  | { kind: 'topRated' };

export type CollectionLandingDef = CollectionLandingKind & {
  slug: string;
  catalogHref: string;
  linkTarget?: 'series' | 'ver';
  shortLabel: string;
  seoTitle: string;
  h1: string;
  description: string;
  intro: string;
};

export const COUNTRY_LANDINGS: readonly CountryLandingDef[] = [
  {
    slug: 'tailandia',
    code: 'TH',
    countryNames: ['Tailandia'],
    catalogHref: '/catalogo?country=Tailandia',
    shortLabel: 'Tailandia',
    seoTitle: 'Series BL de Tailandia — Catálogo Completo',
    h1: 'Series BL de Tailandia',
    description:
      'Catálogo de series BL tailandesas (Thai BL): estrenos, clásicos, sinopsis, reparto, dónde ver legalmente y calificaciones en español.',
    intro:
      'Explorá todas las series, películas y especiales BL de Tailandia curados en MundoBL, desde clásicos universitarios hasta los estrenos más recientes de GMMTV, Be On Cloud, Domundi y productoras independientes.',
  },
  {
    slug: 'corea-del-sur',
    code: 'KR',
    countryNames: ['Corea del Sur', 'Corea'],
    catalogHref: '/catalogo?country=Corea%20del%20Sur',
    shortLabel: 'Corea del Sur',
    seoTitle: 'Series BL de Corea del Sur (K-BL) — Catálogo Completo',
    h1: 'Series BL de Corea del Sur',
    description:
      'Catálogo completo de K-BL y doramas BL coreanos con sinopsis, reparto, temporadas, calificación y dónde ver legalmente.',
    intro:
      'Descubrí los dramas y películas BL de Corea del Sur: historias cortas, producciones cinematográficas y series completas con ficha, reparto y seguimiento.',
  },
  {
    slug: 'japon',
    code: 'JP',
    countryNames: ['Japón', 'Japan'],
    catalogHref: '/catalogo?country=Jap%C3%B3n',
    shortLabel: 'Japón',
    seoTitle: 'Series BL de Japón (J-BL) — Catálogo Completo',
    h1: 'Series BL de Japón',
    description:
      'Series, películas y especiales BL japoneses (J-BL / Yaoi live-action): fichas en español, reparto, sinopsis y dónde ver.',
    intro:
      'Recorré el catálogo de J-BL en MundoBL: adaptaciones de manga, dramas intimistas, comedias románticas y películas japonesas con ficha completa.',
  },
  {
    slug: 'taiwan',
    code: 'TW',
    countryNames: ['Taiwán', 'Taiwan'],
    catalogHref: '/catalogo?country=Taiw%C3%A1n',
    shortLabel: 'Taiwán',
    seoTitle: 'Series BL de Taiwán — Catálogo Completo',
    h1: 'Series BL de Taiwán',
    description:
      'Series y películas BL de Taiwán (HIStory, VBL y más) con reseñas, sinopsis, reparto y plataformas oficiales en español.',
    intro:
      'Conocé las producciones BL de Taiwán: pioneras del género en Asia como la saga HIStory, VBL Series y largometrajes con seguimiento episodio por episodio.',
  },
  {
    slug: 'filipinas',
    code: 'PH',
    countryNames: ['Filipinas'],
    catalogHref: '/catalogo?country=Filipinas',
    shortLabel: 'Filipinas',
    seoTitle: 'Series BL de Filipinas (Pinoy BL) — Catálogo Completo',
    h1: 'Series BL de Filipinas',
    description:
      'Catálogo de series BL filipinas (Pinoy BL): títulos independientes, webseries oficiales y películas con sinopsis y enlaces.',
    intro:
      'Explorá las series y webseries Pinoy BL de Filipinas, incluyendo producciones de IdeaFirst, Oxin Films, Black Sheep y canales oficiales gratuitos.',
  },
  {
    slug: 'china',
    code: 'CN',
    countryNames: ['China'],
    catalogHref: '/catalogo?country=China',
    shortLabel: 'China',
    seoTitle: 'Series BL y Bromance de China — Catálogo Completo',
    h1: 'Series BL y Bromance de China',
    description:
      'Dramas BL, danmei y bromance chinos con ficha completa, sinopsis, reparto, reseñas y seguimiento en español.',
    intro:
      'Encontrá adaptaciones danmei, bromances históricos, wuxia y producciones contemporáneas de China organizadas con su año, reparto y dónde ver.',
  },
  {
    slug: 'vietnam',
    code: 'VN',
    countryNames: ['Vietnam'],
    catalogHref: '/catalogo?country=Vietnam',
    shortLabel: 'Vietnam',
    seoTitle: 'Series BL de Vietnam — Catálogo Completo',
    h1: 'Series BL de Vietnam',
    description:
      'Catálogo de series y cortos BL de Vietnam con sinopsis, reparto, capítulos oficiales y seguimiento en MundoBL.',
    intro:
      'Descubrí las webseries y películas BL de Vietnam disponibles en canales oficiales y plataformas con licencia, con seguimiento capítulo a capítulo.',
  },
];

export const COLLECTION_LANDINGS: readonly CollectionLandingDef[] = [
  {
    slug: 'peliculas-bl',
    kind: 'type',
    contentType: 'pelicula',
    catalogHref: '/catalogo?type=pelicula',
    shortLabel: 'Películas BL',
    seoTitle: 'Películas BL y GL Asiáticas — Catálogo Completo',
    h1: 'Películas BL y GL Asiáticas',
    description:
      'Catálogo de películas BL y GL de Tailandia, Japón, Corea, Taiwán y más países asiáticos con sinopsis, calificación y dónde ver.',
    intro:
      'Largometrajes románticos, dramas y comedias BL y GL de toda Asia para ver en una noche, ordenados por año y calificación.',
  },
  {
    slug: 'cortos-bl',
    kind: 'type',
    contentType: 'corto',
    catalogHref: '/catalogo?type=corto',
    shortLabel: 'Cortometrajes',
    seoTitle: 'Cortometrajes BL y GL — Catálogo Completo',
    h1: 'Cortometrajes BL y GL',
    description:
      'Cortos BL y GL asiáticos con ficha, sinopsis, año y enlaces oficiales para ver online y registrar en tu lista.',
    intro:
      'Historias breves y cortometrajes BL y GL de festivales, estudios independientes y productoras asiáticas.',
  },
  {
    slug: 'gl',
    kind: 'gl',
    catalogHref: '/ver',
    linkTarget: 'ver',
    shortLabel: 'Series GL',
    seoTitle: 'Dónde ver series GL (Girls Love) asiáticas',
    h1: 'Series GL (Girls Love) Asiáticas',
    description:
      'Descubrí series GL de Tailandia y Filipinas con capítulos de canales oficiales para ver en MundoBL.',
    intro:
      'Elegí una historia de amor entre mujeres y seguí los capítulos desde los canales oficiales. La disponibilidad puede variar según tu país.',
  },
  {
    slug: 'ver-series',
    kind: 'watchable',
    catalogHref: '/ver',
    linkTarget: 'ver',
    shortLabel: 'Ver en MundoBL',
    seoTitle: 'Dónde ver series BL y GL en canales oficiales',
    h1: 'Series BL y GL para ver en MundoBL',
    description:
      'Explorá series y cortos BL y GL con episodios de canales oficiales y guardá tu progreso en MundoBL.',
    intro:
      'Elegí una historia y consultá los episodios disponibles. Algunos videos pueden requerir una cuenta en la plataforma de origen o tener restricciones según tu país.',
  },
  {
    slug: 'mejor-calificadas',
    kind: 'topRated',
    catalogHref: '/catalogo?rating=8',
    shortLabel: 'Mejor calificadas',
    seoTitle: 'Mejores Series BL y GL Según el Catálogo',
    h1: 'Mejores Series BL y GL',
    description:
      'Ranking de las series y películas BL y GL mejor calificadas del catálogo curado de MundoBL (puntaje 8 o superior).',
    intro:
      'Selección con los títulos de puntaje 8 o superior del catálogo curado, ideales para empezar o elegir tu próxima serie.',
  },
];

export function findCountryLanding(slug: string): CountryLandingDef | null {
  return COUNTRY_LANDINGS.find((entry) => entry.slug === slug) ?? null;
}

export function findCollectionLanding(
  slug: string
): CollectionLandingDef | null {
  return COLLECTION_LANDINGS.find((entry) => entry.slug === slug) ?? null;
}

export const ALL_LANDING_PATHS: readonly string[] = [
  ...COUNTRY_LANDINGS.map((c) => `/catalogo/pais/${c.slug}`),
  ...COLLECTION_LANDINGS.map((c) => `/catalogo/coleccion/${c.slug}`),
];

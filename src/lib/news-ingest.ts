import { XMLParser } from 'fast-xml-parser';
import { prisma } from './database';
import { findInChunks } from './d1-lists';
import { caseVariants } from './text-match';
import { OFFICIAL_CHANNELS } from './official-channels';
import { fetchYouTubeChannel } from './channel-fetcher';
import { runCronJob } from './cron-runs';
import { prepareNews } from './news-translation';
import { isSeriesTrailer } from './news-topics';
import { newsSourcePauseReason } from './news-source-policy';

/**
 * Ingesta diaria de noticias (la corre /api/cron/daily). Todo entra en
 * REVIEW: nada se publica sin que alguien lo lea (/admin/noticias, un click).
 *
 * Fuentes: el RSS de los sitios recomendados de la categoria "noticias" y
 * los avances de series nuevas de los canales oficiales. Se deduplica por
 * originalUrl y se intenta asociar cada noticia a una serie del catalogo.
 */

const DAY_MS = 24 * 60 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8000;
const RSS_MAX_AGE_DAYS = 7;
const VIDEO_MAX_AGE_DAYS = 3;
const PER_SOURCE_LIMIT = 5;
const MAX_NEW_PER_RUN = 10;
// Sus avances son dramas chinos doblados, o catalogo general (cine, musica),
// no BL. Son oficiales para episodios, pero no fuente de noticias BL.
const EXCLUDED_CHANNELS = new Set([
  'WeTVThailand',
  'blacksheepph',
  'animastudiosph',
  'vuluanentertainment',
  'gtv-drama',
  'youkuenglish',
  'huacetvenglish',
  'ticket2me',
  'regalentertainmentinc',
  // General short-film channels, not dedicated BL/GL news sources.
  'kiskiskeepitshort',
  'brianjordanalvarez',
  'lombadafilmes',
]);
// El avance de una serie, no el del proximo capitulo ("EP.3") ni el de una
// cancion ("Ost.").
// Sitio dedicado a BL/GL, o nota que habla de eso. De un sitio general
// (K-pop, cine) entra solo lo que nombra una serie del catalogo o esto.
// Un canal puede publicar episodios oficiales sin especializarse en BL o GL.
const DEDICATED = new Set([
  'iqiyiunlabeled',
  'revengedlove',
  'gaymeangirls',
  'gagaoolalaofficial',
  'nooto-bl',
  'queerdeep',
  'strongberrykr',
  'lotusvisualpro',
  'dearstraightpeople',
  'nqvmedia',
]);
const BL_TOPIC =
  /\b(bl|gl|lgbtq?|queer|yaoi)\b|boys['’]? ?love|girls['’]? ?love|ซีรีส์วาย|ซีรีส์ยูริ|ボーイズラブ|百合|耽美/i;

interface Candidate {
  title: string;
  summary: string;
  originalUrl: string;
  sourceName: string;
  imageUrl: string | null;
  publishedAt: Date | null;
  /** Viene de un sitio o canal dedicado a BL/GL. */
  blSource: boolean;
}

type Media = { '@_url'?: string; '@_type'?: string };
interface RssItem {
  title?: unknown;
  link?: unknown;
  pubDate?: unknown;
  description?: unknown;
  'content:encoded'?: unknown;
  enclosure?: Media;
  'media:content'?: Media | Media[];
  'media:thumbnail'?: Media | Media[];
}
interface AtomEntry {
  title?: unknown;
  link?:
    | { '@_href'?: string; '@_rel'?: string }
    | Array<{ '@_href'?: string; '@_rel'?: string }>;
  published?: unknown;
  updated?: unknown;
  summary?: unknown;
  content?: unknown;
}
interface FeedDoc {
  rss?: { channel?: { item?: RssItem | RssItem[] } };
  feed?: { entry?: AtomEntry | AtomEntry[] };
}

const parser = new XMLParser({ ignoreAttributes: false });

const toArray = <T>(value: T | T[] | undefined): T[] =>
  value === undefined ? [] : Array.isArray(value) ? value : [value];

function text(value: unknown): string {
  if (typeof value === 'string' || typeof value === 'number')
    return String(value);
  if (value && typeof value === 'object' && '#text' in value) {
    return String((value as { '#text': unknown })['#text']);
  }
  return '';
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  quot: '"',
  apos: "'",
  lt: '<',
  gt: '>',
  nbsp: ' ',
};

function stripHtml(html: string): string {
  return html
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) =>
      String.fromCodePoint(parseInt(hex, 16))
    )
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (all, name: string) => NAMED_ENTITIES[name] ?? all)
    .replace(/\s+/g, ' ')
    .trim();
}

function excerpt(raw: string, max = 3800): string {
  const value = raw
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/(?:^|\s)[#@][\p{L}\p{N}_.-]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (value.length <= max) return value;
  const cut = value.slice(0, max);
  const boundary = Math.max(
    ...['. ', '! ', '? ', '。', '！', '？'].map((end) => cut.lastIndexOf(end))
  );
  if (boundary > max / 2) return cut.slice(0, boundary + 1);
  return (
    cut.slice(0, cut.lastIndexOf(' ') > 0 ? cut.lastIndexOf(' ') : max) + '…'
  );
}

function parseDate(value: string): Date | null {
  const date = value ? new Date(value) : null;
  return date && !isNaN(date.getTime()) ? date : null;
}

async function fetchText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      headers: { 'User-Agent': 'MundoBL (+https://mundobl.com.ar)' },
    });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

/** El feed del sitio: el <link rel="alternate"> de su home, o /feed. */
async function discoverFeed(siteUrl: string): Promise<string> {
  const html = await fetchText(siteUrl);
  const tag = html?.match(
    /<link[^>]+type=["']application\/(?:rss|atom)\+xml["'][^>]*>/i
  )?.[0];
  const href = tag?.match(/href=["']([^"']+)["']/i)?.[1];
  return new URL(href ?? '/feed', siteUrl).toString();
}

function firstImage(item: RssItem): string | null {
  const media = [
    ...toArray(item['media:content']),
    ...toArray(item['media:thumbnail']),
    ...toArray(item.enclosure),
  ].find(
    (m) => m['@_url'] && (!m['@_type'] || m['@_type'].startsWith('image'))
  );
  if (media?.['@_url']) return media['@_url'];
  const inline = text(item['content:encoded']) || text(item.description);
  return inline.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1] ?? null;
}

function fromFeed(
  xml: string,
  sourceName: string,
  blSource: boolean
): Candidate[] {
  let doc: FeedDoc;
  try {
    doc = parser.parse(xml) as FeedDoc;
  } catch {
    throw new Error('Invalid news feed XML.');
  }
  if (!doc.rss?.channel && !doc.feed)
    throw new Error('Response is not an RSS or Atom feed.');
  const rss = toArray(doc.rss?.channel?.item).map((item): Candidate => {
    const title = stripHtml(text(item.title));
    return {
      title,
      summary:
        excerpt(
          stripHtml(text(item['content:encoded']) || text(item.description))
        ) || title,
      originalUrl: text(item.link).trim(),
      sourceName,
      blSource,
      imageUrl: firstImage(item),
      publishedAt: parseDate(text(item.pubDate)),
    };
  });
  const atom = toArray(doc.feed?.entry).map((entry): Candidate => {
    const links = toArray(entry.link);
    const link =
      links.find((l) => !l['@_rel'] || l['@_rel'] === 'alternate') ?? links[0];
    const title = stripHtml(text(entry.title));
    return {
      title,
      summary:
        excerpt(stripHtml(text(entry.content) || text(entry.summary))) || title,
      originalUrl: link?.['@_href']?.trim() ?? '',
      sourceName,
      blSource,
      imageUrl: null,
      publishedAt: parseDate(text(entry.published) || text(entry.updated)),
    };
  });
  return [...rss, ...atom];
}

function isRecent(candidate: Candidate, maxAgeDays: number): boolean {
  return (
    candidate.publishedAt !== null &&
    candidate.publishedAt.getTime() >= Date.now() - maxAgeDays * DAY_MS
  );
}

async function fromNewsSites(): Promise<{
  items: Candidate[];
  failed: number;
  sources: number;
  skippedSources: Array<{ name: string; reason: string }>;
}> {
  const sites = await prisma.recommendedSite.findMany({
    where: { category: { in: caseVariants('noticias') } },
    select: { name: true, url: true },
  });
  let failed = 0;
  const skippedSources: Array<{ name: string; reason: string }> = [];
  const activeSites = sites.filter((site) => {
    const reason = newsSourcePauseReason(site.url);
    if (!reason) return true;
    skippedSources.push({ name: site.name, reason });
    return false;
  });
  const batches = await Promise.all(
    activeSites.map(async (site) => {
      try {
        const xml = await fetchText(await discoverFeed(site.url));
        if (!xml) {
          failed++;
          return [];
        }
        // Por nombre y dominio: la descripcion de un sitio general suele
        // mencionar BL igual.
        const blSource = BL_TOPIC.test(`${site.name} ${site.url}`);
        return fromFeed(xml, site.name, blSource)
          .filter(
            (c) =>
              c.title &&
              c.originalUrl.startsWith('http') &&
              isRecent(c, RSS_MAX_AGE_DAYS)
          )
          .slice(0, PER_SOURCE_LIMIT);
      } catch {
        failed++;
        return [];
      }
    })
  );
  return {
    items: batches.flat(),
    failed,
    sources: activeSites.length,
    skippedSources,
  };
}

async function fromOfficialTrailers(): Promise<{
  items: Candidate[];
  failed: number;
  sources: number;
}> {
  const channels = OFFICIAL_CHANNELS.filter(
    (channel) => channel.channelId && !EXCLUDED_CHANNELS.has(channel.handle)
  );
  let failed = 0;
  const batches = await Promise.all(
    channels.map(async (channel) => {
      try {
        const { videos } = await fetchYouTubeChannel(
          `https://www.youtube.com/channel/${channel.channelId}`
        );
        return videos
          .map(
            (video): Candidate => ({
              title: video.title,
              summary: excerpt(video.description) || video.title,
              originalUrl: video.videoUrl,
              sourceName: video.channelName,
              imageUrl: video.thumbnailUrl || null,
              blSource:
                DEDICATED.has(channel.handle.toLowerCase()) ||
                BL_TOPIC.test(video.description),
              publishedAt: parseDate(video.publishedAt),
            })
          )
          .filter(
            (c) => isSeriesTrailer(c.title) && isRecent(c, VIDEO_MAX_AGE_DAYS)
          )
          .slice(0, PER_SOURCE_LIMIT);
      } catch {
        failed++;
        return [];
      }
    })
  );
  return { items: batches.flat(), failed, sources: channels.length };
}

/**
 * Asocia una noticia a la serie del catalogo cuyo titulo aparece en ella,
 * como frase y no palabras sueltas. Titulos genericos ("First Love", "Us")
 * quedan afuera: matchearian notas de cualquier cosa. Es una sugerencia:
 * quien revisa la cola la corrige antes de publicar.
 */
async function loadSeriesMatcher(): Promise<(title: string) => number | null> {
  const series = await prisma.series.findMany({
    where: { origin: 'CURATED', visibility: 'VISIBLE' },
    select: { id: true, title: true },
  });
  const wordsOf = (title: string) =>
    title
      .toLowerCase()
      .normalize('NFC')
      .split(/[^\p{L}\p{N}]+/u)
      .filter(Boolean);
  const entries = series
    .map((s) => ({ id: s.id, tokens: wordsOf(s.title) }))
    .filter(({ tokens }) => tokens.join('').length >= 3)
    // Los mas largos primero: "Bad Buddy Series 2" gana a "Bad Buddy".
    .sort((a, b) => b.tokens.length - a.tokens.length);
  return (title) => {
    const words = ` ${wordsOf(title).join(' ')} `;
    const quoted = Array.from(
      title.matchAll(/[“「『«"]([^”」』»"]+)[”」』»"]/gu),
      (m) => wordsOf(m[1]).join(' ')
    );
    return (
      entries.find(
        ({ tokens }) =>
          quoted.includes(tokens.join(' ')) ||
          (tokens.length >= 3 &&
            tokens.join('').length >= 10 &&
            words.includes(` ${tokens.join(' ')} `))
      )?.id ?? null
    );
  };
}

export async function ingestNews({ dryRun = false } = {}) {
  const [sites, trailers] = await Promise.all([
    fromNewsSites(),
    fromOfficialTrailers(),
  ]);
  if (
    sites.sources + trailers.sources > 0 &&
    sites.failed + trailers.failed === sites.sources + trailers.sources
  ) {
    throw new Error('No news source could be read.');
  }
  const matchSeries = await loadSeriesMatcher();
  const candidates = [...sites.items, ...trailers.items].filter(
    (c) =>
      c.blSource ||
      matchSeries(c.title) !== null ||
      BL_TOPIC.test(`${c.title} ${c.summary}`)
  );

  const seen = new Set<string>();
  const unique = candidates.filter((c) => {
    if (seen.has(c.originalUrl)) return false;
    seen.add(c.originalUrl);
    return true;
  });
  const existing = await findInChunks(
    unique.map((c) => c.originalUrl),
    (chunk) =>
      prisma.news.findMany({
        where: { originalUrl: { in: chunk } },
        select: { originalUrl: true },
      })
  );
  const known = new Set(existing.map((n) => n.originalUrl));
  const fresh = unique
    .filter(
      (c) =>
        !known.has(c.originalUrl) &&
        /^https?:\/\//i.test(c.originalUrl) &&
        c.summary !== c.title &&
        c.summary.length >= 100
    )
    .sort(
      (a, b) =>
        (b.publishedAt?.getTime() ?? 0) - (a.publishedAt?.getTime() ?? 0)
    )
    .slice(0, MAX_NEW_PER_RUN);

  let created = 0;
  if (fresh.length > 0 && !dryRun) {
    const inputs = fresh.map((c) => ({
      title: c.title,
      summary: JSON.stringify({
        source: c.sourceName,
        published: c.publishedAt?.toISOString(),
        text: c.summary,
      }),
    }));
    const drafts = await prepareNews(inputs);
    const titles = new Set<string>();
    const rows = fresh.flatMap((c, index) => {
      const draft = drafts[index];
      if (!draft) return [];
      const { title, summary } = draft;
      const key = title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
      if (!key || titles.has(key)) return [];
      titles.add(key);
      return [
        {
          title,
          summary,
          originalUrl: c.originalUrl,
          sourceName: c.sourceName,
          imageUrl:
            c.imageUrl && /^https:\/\//i.test(c.imageUrl) ? c.imageUrl : null,
          publishedAt: c.publishedAt,
          status: 'REVIEW' as const,
          aiGenerated: true,
          relatedSeriesId: matchSeries(c.title),
        },
      ];
    });
    if (rows.length)
      created = (await prisma.news.createMany({ data: rows })).count;
  }

  return {
    sources: sites.sources + trailers.sources,
    failedSources: sites.failed + trailers.failed,
    skippedSources: sites.skippedSources,
    candidates: unique.length,
    created,
    rejected: dryRun ? 0 : fresh.length - created,
    preview: fresh.map((c) => ({
      title: c.title,
      source: c.sourceName,
      seriesId: matchSeries(c.title),
    })),
  };
}

export function runNewsIngestJob(trigger: 'manual' | 'schedule' = 'schedule') {
  return runCronJob(
    'news',
    () => ingestNews(),
    (result) => ({
      trigger,
      sources: result.sources,
      failedSources: result.failedSources,
      skippedSources: JSON.stringify(result.skippedSources),
      candidates: result.candidates,
      created: result.created,
      rejected: result.rejected,
    }),
    { trigger }
  );
}

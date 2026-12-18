export const WATCH_PROVIDERS = ['Viki', 'GagaOOLala', 'WeTV'] as const;
export type WatchProvider = (typeof WATCH_PROVIDERS)[number];

const destinations: Record<WatchProvider, [string, RegExp]> = {
  Viki: ['viki.com', /^\/tv\/\d+c(?:-[\w-]+)?\/?$/],
  GagaOOLala: [
    'gagaoolala.com',
    /^\/(?:[\w-]+\/)?videos\/\d+(?:\/[\w-]+)?\/?$/,
  ],
  WeTV: ['wetv.vip', /^\/(?:[\w-]+\/)?(?:album|play)\/[\w-]+(?:\/[^/]+)?\/?$/],
};

export interface ExternalWatchLink {
  id: number;
  platform: string;
  official: boolean;
  url: string;
}

/** Only public title/episode pages on the named service, never homepages. */
export function externalWatchLinks(links: readonly ExternalWatchLink[]) {
  return WATCH_PROVIDERS.flatMap((provider) => {
    const [host, path] = destinations[provider];
    const match = links.find((link) => {
      if (!link.official || provider !== link.platform) return false;
      try {
        const url = new URL(link.url);
        return (
          url.protocol === 'https:' &&
          !url.username &&
          !url.password &&
          !url.port &&
          [host, 'www.' + host].includes(url.hostname) &&
          path.test(url.pathname)
        );
      } catch {
        return false;
      }
    });
    return match ? [match] : [];
  });
}

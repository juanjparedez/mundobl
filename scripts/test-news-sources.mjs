import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { XMLParser } from 'fast-xml-parser';
function load(path, mocks = {}) {
  const code = ts.transpileModule(readFileSync(path, 'utf8'), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  const exports = {};
  new Function('require', 'exports', code)((n) => {
    if (!(n in mocks)) throw Error(n);
    return mocks[n];
  }, exports);
  return exports;
}
const policy = load('src/lib/news-source-policy.ts');
assert(policy.newsSourcePauseReason('https://www.bltai.com/'));
assert.equal(
  policy.newsSourcePauseReason('https://bltai.com.example.org/'),
  null
);
let sites = [];
let response = '<html>not a feed</html>';
let fetched = 0;
const realFetch = globalThis.fetch;
globalThis.fetch = async () => {
  fetched++;
  return new Response(response);
};
const { ingestNews } = load('src/lib/news-ingest.ts', {
  'fast-xml-parser': { XMLParser },
  './news-source-policy': policy,
  './text-match': load('src/lib/text-match.ts'),
  './d1-lists': load('src/lib/d1-lists.ts'),
  './database': {
    prisma: {
      recommendedSite: { findMany: async () => sites },
      series: {
        findMany: async () => [
          { title: 'Boyfriend', id: 84 },
          { title: 'First Love', id: 764 },
        ],
      },
      news: { findMany: async () => [] },
    },
  },
  './official-channels': { OFFICIAL_CHANNELS: [] },
  './channel-fetcher': {},
  './channel-sweep': { titleTokens: (s) => s.split(' ') },
  './cron-runs': {},
  './news-translation': {
    prepareNews: () => {
      throw Error('must not translate in dry run');
    },
  },
  './news-topics': { isSeriesTrailer: () => true },
});
try {
  sites = [{ name: 'BLTai', url: 'https://bltai.com/' }];
  let r = await ingestNews({ dryRun: true });
  assert.equal(fetched, 0);
  assert.equal(r.skippedSources.length, 1);
  assert.equal(r.sources, 0);
  sites = [{ name: 'Broken', url: 'https://example.org' }];
  await assert.rejects(ingestNews({ dryRun: true }), /No news source/);
  response = '<rss><channel><title>Empty valid feed</title></channel></rss>';
  r = await ingestNews({ dryRun: true });
  assert.equal(r.failedSources, 0);
  assert.equal(r.candidates, 0);
  response =
    '<feed xmlns="http://www.w3.org/2005/Atom"><title>Empty Atom</title></feed>';
  r = await ingestNews({ dryRun: true });
  assert.equal(r.failedSources, 0);
  sites = [
    { name: 'Invalid URL', url: 'not a url' },
    { name: 'Good', url: 'https://example.org' },
  ];
  r = await ingestNews({ dryRun: true });
  assert.equal(r.failedSources, 1);
  assert.equal(r.sources, 2);
  sites = [{ name: 'Example', url: 'https://example.org' }];
  const titles = [
    'Actor and boyfriend announce breakup',
    'They rekindle their first love',
    'Season two of “First Love” announced',
    'New Thai BL series releases its cast',
  ];
  response =
    '<rss><channel>' +
    titles
      .map(
        (t, i) =>
          '<item><title>' +
          t +
          '</title><link>https://example.org/' +
          i +
          '</link><pubDate>' +
          new Date().toUTCString() +
          '</pubDate><description>' +
          'Long article. '.repeat(12) +
          '</description></item>'
      )
      .join('') +
    '</channel></rss>';
  r = await ingestNews({ dryRun: true });
  assert.deepEqual(
    r.preview.map((p) => p.seriesId),
    [764, null]
  );
  console.log('News source policy and feed validation passed');
} finally {
  globalThis.fetch = realFetch;
}

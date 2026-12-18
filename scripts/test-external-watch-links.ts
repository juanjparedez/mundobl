import assert from 'node:assert/strict';
import {
  externalWatchLinks,
  WATCH_PROVIDERS,
} from '../src/lib/external-watch-links';
import { platformLinks } from './data/platform-links-2026-12-18';

const links = platformLinks.map(([id, , , platform, url]) => ({
  id,
  platform,
  url,
  official: true,
}));
assert.equal(new Set(links.map((link) => link.id)).size, links.length);
for (const link of links) assert.deepEqual(externalWatchLinks([link]), [link]);
assert.deepEqual(
  externalWatchLinks([...links, ...links]).map((link) => link.platform),
  WATCH_PROVIDERS
);
const viki = links.find((link) => link.platform === 'Viki')!;
assert.deepEqual(
  externalWatchLinks([
    { ...viki, official: false },
    { ...viki, platform: 'WeTV' },
  ]),
  []
);
for (const url of [
  'invalid',
  'https://www.viki.com/',
  'http://www.viki.com/tv/37454c',
  'https://www.viki.com.example.org/tv/37454c',
  'https://user@www.viki.com/tv/37454c',
  'https://www.viki.com/redirect?url=/tv/37454c',
]) {
  assert.deepEqual(externalWatchLinks([{ ...viki, url }]), []);
}

import assert from 'node:assert/strict';
import { outboundRel, withOutboundUtm } from '../src/lib/outbound-links';
import {
  isBlockedWatchUrl,
  LISTED_WATCH_LINK_WHERE,
} from '../src/lib/official-channels';

const tagged = new URL(
  withOutboundUtm('https://www.youtube.com/watch?v=abc', true)
);
assert.equal(tagged.searchParams.get('v'), 'abc');
assert.equal(tagged.searchParams.get('utm_source'), 'mundobl');
assert.equal(tagged.searchParams.get('utm_medium'), 'referral');
assert.equal(tagged.searchParams.get('utm_campaign'), 'where_to_watch');

const unofficial = 'https://example.com/serie';
assert.equal(withOutboundUtm(unofficial, false), unofficial);
const existing = 'https://www.viki.com/tv/1?utm_source=partner';
assert.equal(withOutboundUtm(existing, true), existing);
assert.equal(
  withOutboundUtm('http://insecure.test/x', true),
  'http://insecure.test/x'
);
assert.equal(withOutboundUtm('not a url', true), 'not a url');

assert.equal(outboundRel(true).includes('noreferrer'), false);
assert.equal(outboundRel(false).includes('noreferrer'), true);
assert.ok(outboundRel(true).includes('noopener'));

const customTagged = new URL(
  withOutboundUtm('https://www.youtube.com/@GMMTV', true, {
    medium: 'embed_player',
    campaign: 'channel_subscribe',
  })
);
assert.equal(customTagged.searchParams.get('utm_source'), 'mundobl');
assert.equal(customTagged.searchParams.get('utm_medium'), 'embed_player');
assert.equal(
  customTagged.searchParams.get('utm_campaign'),
  'channel_subscribe'
);

// Hosts piratas: nunca se guardan ni se listan en "Dónde ver".
assert.ok(isBlockedWatchUrl('https://doramasflix.io/doramas/only-friends'));
assert.ok(isBlockedWatchUrl('http://www.doramasflix.com/x'));
assert.ok(!isBlockedWatchUrl('https://www.viki.com/tv/1'));
assert.ok(!isBlockedWatchUrl('not a url'));
assert.deepEqual(
  LISTED_WATCH_LINK_WHERE.NOT.map((c) => c.url.contains),
  ['doramasflix.io', 'doramasflix.com']
);

console.log(
  'Outbound links: UTM only on official https links, existing UTMs kept, rel by officiality, pirate hosts blocked passed.'
);

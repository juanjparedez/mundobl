import assert from 'node:assert/strict';
import {
  parsePlans,
  parsePlatformInput,
  toPlatformAdmin,
  toPlatformInfo,
  type StreamingPlatformRow,
} from '../src/lib/streaming-platforms';

const valid = {
  name: ' Crunchyroll ',
  slug: 'Crunchyroll',
  sourceUrl: 'https://www.crunchyroll.com/es/premium',
  reviewedOn: '2026-12-12',
  countryCode: 'AR',
  pricingStatus: 'observed',
  plans: [{ name: 'Fan', amount: '5199', currency: 'ARS', months: 1 }],
  sortOrder: 90,
};
const parsed = parsePlatformInput(valid);
assert.ok(parsed.ok);
assert.equal(parsed.data.name, 'Crunchyroll');
assert.equal(parsed.data.slug, 'crunchyroll');
assert.deepEqual(JSON.parse(parsed.data.plans), [
  { name: 'Fan', amount: 5199, currency: 'ARS', months: 1 },
]);
assert.equal(parsed.data.active, true);
assert.equal(parsed.data.descriptionKey, null);
const keyed = parsePlatformInput({ ...valid, descriptionKey: 'crunchyroll' });
assert.ok(keyed.ok);
assert.equal(keyed.data.descriptionKey, 'crunchyroll');

const reject = (patch: Record<string, unknown>, error: string) => {
  const result = parsePlatformInput({ ...valid, ...patch });
  assert.ok(!result.ok, JSON.stringify(patch));
  assert.equal(result.error, error);
};
reject({ name: '' }, 'name');
reject({ slug: 'con espacios' }, 'slug');
reject({ sourceUrl: 'http://insecure.test' }, 'sourceUrl');
reject({ sourceUrl: 'javascript:alert(1)' }, 'sourceUrl');
reject({ reviewedOn: '12/12/2026' }, 'reviewedOn');
reject({ countryCode: 'BR' }, 'country');
reject({ pricingStatus: 'closing' }, 'pricingStatus');
reject({ descriptionKey: 'otra' }, 'descriptionKey');
// Un precio no confirmado va como "consult": "observed" sin planes no pasa.
reject({ plans: [] }, 'plans');
reject(
  { plans: [{ name: 'X', amount: -1, currency: 'ARS', months: 1 }] },
  'plans'
);
reject(
  { plans: [{ name: 'X', amount: 1, currency: 'EUR', months: 1 }] },
  'plans'
);
reject(
  { plans: [{ name: 'X', amount: 1, currency: 'ARS', months: 2 }] },
  'plans'
);

// "consult" descarta planes: nunca queda un importe viejo como vigente.
const consult = parsePlatformInput({ ...valid, pricingStatus: 'consult' });
assert.ok(consult.ok);
assert.equal(consult.data.plans, '[]');

const row: StreamingPlatformRow = {
  id: 1,
  slug: 'nueva',
  name: 'Nueva',
  descriptionKey: 'inexistente',
  description: 'Texto editorial',
  sourceUrl: 'https://example.com',
  reviewedOn: '2026-12-12',
  countryCode: 'AR',
  pricingStatus: 'observed',
  plans: 'no es json',
  sortOrder: 0,
  active: false,
};
assert.deepEqual(parsePlans('no es json'), []);
const info = toPlatformInfo(row);
// Key desconocida -> se usa la descripcion; plan corrupto -> "consult".
assert.equal(info.descriptionKey, null);
assert.equal(info.description, 'Texto editorial');
assert.equal(info.pricingStatus, 'consult');
assert.deepEqual(info.plans, []);
assert.equal(info.country, 'AR');
assert.equal(
  toPlatformAdmin({ ...row, descriptionKey: 'netflix' }).descriptionKey,
  'netflix'
);
assert.equal(toPlatformAdmin(row).active, false);

console.log(
  'Streaming platforms: admin input validation, consult drops plans, corrupt rows degrade safely passed.'
);

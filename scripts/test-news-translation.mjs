import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
let output;
const queue = [];
const calls = [];
const state = { failure: null };
function load(path, mocks = {}) {
  const code = ts.transpileModule(readFileSync(path, 'utf8'), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  const exports = {};
  new Function('require', 'exports', code)((name) => {
    if (!(name in mocks)) throw new Error(name);
    return mocks[name];
  }, exports);
  return exports;
}
const { translateNewsToSpanish, reviewNews, prepareNews } = load(
  'src/lib/news-translation.ts',
  {
    './gemini': {
      stripJsonFences: (s) => s,
      generateText: async (options) => {
        calls.push(options);
        assert.ok(options.responseJsonSchema);
        assert(!options.prompt.includes('PRIVATE'));
        assert(options.signal instanceof AbortSignal);
        assert.equal(options.responseMimeType, 'application/json');
        for (const item of JSON.parse(options.prompt).items) {
          assert.deepEqual(
            Object.keys(item).sort(),
            item.source ? ['draft', 'id', 'source'] : ['id', 'summary', 'title']
          );
        }
        if (state.failure) throw state.failure;
        return JSON.stringify(queue.shift() ?? output);
      },
    },
  }
);
const inputs = [
  { title: 'Review', summary: 'English excerpt', florNotes: 'PRIVATE' },
  { title: '予告', summary: '原文' },
];
const row = (id) => ({
  id,
  language: 'es',
  title: 'Reseña',
  summary: 'Resumen en español.',
});
output = { items: [row(1), row(0)] };
assert.deepEqual(
  await translateNewsToSpanish(inputs),
  inputs.map(() => ({ title: 'Reseña', summary: 'Resumen en español.' }))
);
for (const bad of [
  null,
  {},
  { items: [row(0)] },
  { items: [row(0), row(0)] },
  { items: [row(0), { ...row(1), language: 'en' }] },
  { items: [row(0), { ...row(1), summary: '' }] },
]) {
  output = bad;
  await assert.rejects(translateNewsToSpanish(inputs));
}
const draft = {
  title: 'Un estreno',
  summary:
    'La productora anunció la fecha de estreno y presentó el primer avance de su próxima serie.\n\nEl video presenta a la pareja principal en su primer día de trabajo.',
};
output = {
  reviews: [
    { id: 1, approved: false },
    { id: 0, approved: true },
  ],
};
assert.deepEqual(await reviewNews(inputs, [draft, draft]), [true, false]);
assert.deepEqual(await reviewNews(inputs, [row(0), draft]), [false, false]);
output = { reviews: [{ id: 0, approved: true }] };
await assert.rejects(reviewNews(inputs, [draft, draft]), /Incomplete/);
calls.length = 0;
const good = { ...row(0), ...draft };
queue.push(
  {
    items: [
      good,
      { ...good, id: 1 },
      { ...good, id: 2 },
      { ...row(3), title: '', summary: '' },
    ],
  },
  {
    reviews: [
      { id: 0, approved: true, fix: 'none' },
      { id: 1, approved: false, fix: 'none' },
      { id: 2, approved: false, fix: 'repetition' },
    ],
  },
  { items: [good] },
  { reviews: [{ id: 0, approved: true, fix: 'none' }] }
);
assert.deepEqual(await prepareNews([...inputs, ...inputs]), [
  draft,
  null,
  draft,
  null,
]);
assert.equal(calls.length, 4);
assert.deepEqual(
  calls.map((c) => JSON.parse(c.prompt).items.length),
  [4, 3, 1, 1]
);
assert.match(calls[2].systemInstruction, /repetition/);
assert.equal(JSON.parse(calls[2].prompt).items[0].title, inputs[0].title);
output = { reviews: [{ id: 0, approved: true, fix: 'none' }] };
for (const invalid of [
  { ...draft, title: 'A punto de…' },
  {
    ...draft,
    summary: draft.summary.replace('anunció', 'https://example.org'),
  },
  {
    ...draft,
    summary: draft.summary
      .split('\n\n')
      .slice(0, 1)
      .concat(draft.summary.split('\n\n')[0])
      .join('\n\n'),
  },
  { ...draft, summary: 'Breve.\n\n' + draft.summary },
])
  assert.deepEqual(await reviewNews([inputs[0]], [invalid]), [false]);
queue.push(
  { items: [good] },
  { reviews: [{ id: 0, approved: false, fix: 'style' }] },
  { items: [good] },
  { reviews: [{ id: 0, approved: false, fix: 'style' }] }
);
assert.deepEqual(await prepareNews([inputs[0]]), [null]);
assert.equal(queue.length, 0);
state.failure = new Error('Timeout');
await assert.rejects(translateNewsToSpanish(inputs), /Timeout/);
assert.deepEqual(await translateNewsToSpanish([]), []);
const { isSeriesTrailer } = load('src/lib/news-topics.ts');
for (const title of [
  'Official Trailer Love',
  'ตัวอย่าง Love',
  'ทีเซอร์ Love',
  'Love 예고',
  'Love 티저',
  'Love 予告',
  'Love ティザー',
  'Love 預告',
  'Love 预告',
])
  assert(isSeriesTrailer(title), title);
for (const title of [
  'Official Trailer EP.3',
  'ตัวอย่าง ตอนที่ 2',
  'Love 第3話 予告',
  'Love 3회 예고',
  'Love OST teaser',
  'Interview',
  'Trailer 24 | Episode preview',
  'Teaser Happy New Year',
])
  assert(!isSeriesTrailer(title), title);
console.warn(
  'News translation validation and multilingual trailer tests passed.'
);

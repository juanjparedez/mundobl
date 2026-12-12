import assert from 'node:assert/strict';
import { detectImageType, readImageUpload } from '../src/lib/image-upload';
import {
  MAX_COMMENT_LENGTH,
  parseCommentContent,
} from '../src/lib/comment-input';
import {
  parseFeatureRequestImages,
  parseFeatureRequestInput,
} from '../src/lib/feature-request-input';
import { rejectUnauthorizedCron } from '../src/lib/cron-auth';

// Pruebas de las validaciones de entrada agregadas en la revision de
// seguridad: tipo real de las imagenes subidas, topes de comentarios y
// solicitudes, imagenes solo propias en R2 y el secreto de los crons.

const bytes = (...values: number[]) => new Uint8Array(values);
const text = (value: string) => new TextEncoder().encode(value);

async function main() {
  assert.equal(detectImageType(bytes(0xff, 0xd8, 0xff, 0xe0)), 'image/jpeg');
  assert.equal(
    detectImageType(bytes(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)),
    'image/png'
  );
  assert.equal(detectImageType(text('RIFF\0\0\0\0WEBPVP8 ')), 'image/webp');
  assert.equal(detectImageType(text('GIF89a....')), 'image/gif');
  assert.equal(detectImageType(text('<html><script>')), null);
  assert.equal(detectImageType(text('RIFF\0\0\0\0WAVE')), null);

  // Un HTML declarado como GIF ya no pasa: manda la firma, no el MIME.
  const fake = new FormData();
  fake.set(
    'file',
    new File(['<html>hola</html>'], 'x.gif', { type: 'image/gif' })
  );
  const rejected = await readImageUpload(fake);
  assert.equal(rejected.ok, false);
  const real = new FormData();
  real.set(
    'file',
    new File([text('GIF89a\x01\x00')], 'a b.gif', { type: 'text/plain' })
  );
  const accepted = await readImageUpload(real);
  assert(accepted.ok);
  assert.equal(accepted.type, 'image/gif');
  const big = new FormData();
  big.set('file', new File([new Uint8Array(5 * 1024 * 1024 + 1)], 'big.png'));
  assert.equal((await readImageUpload(big)).ok, false);
  assert.equal((await readImageUpload(new FormData())).ok, false);

  assert.equal(parseCommentContent('  hola  '), 'hola');
  assert.equal(parseCommentContent('   '), null);
  assert.equal(parseCommentContent(42), null);
  assert.equal(
    parseCommentContent('x'.repeat(MAX_COMMENT_LENGTH)),
    'x'.repeat(MAX_COMMENT_LENGTH)
  );
  assert.equal(parseCommentContent('x'.repeat(MAX_COMMENT_LENGTH + 1)), null);

  assert.deepEqual(parseFeatureRequestInput({ title: ' T ', type: 'bug' }), {
    title: 'T',
    description: null,
    type: 'bug',
  });
  assert.equal(parseFeatureRequestInput({ title: 'T', type: 'admin' }), null);
  assert.equal(
    parseFeatureRequestInput({ title: 'x'.repeat(201), type: 'bug' }),
    null
  );
  assert.equal(
    parseFeatureRequestInput({
      title: 'T',
      type: 'idea',
      description: 'x'.repeat(1001),
    }),
    null
  );

  Object.assign(process.env, {
    R2_ACCOUNT_ID: 'a',
    R2_ACCESS_KEY_ID: 'b',
    R2_SECRET_ACCESS_KEY: 'c',
    R2_BUCKET: 'd',
    R2_PUBLIC_HOST: 'img.example.test',
  });
  const own = 'https://img.example.test/feedback/u1/1_a.webp';
  assert.deepEqual(parseFeatureRequestImages(undefined, 'u1'), []);
  assert.deepEqual(parseFeatureRequestImages([own], 'u1'), [own]);
  assert.equal(parseFeatureRequestImages([own], 'u2'), null);
  assert.equal(
    parseFeatureRequestImages(['https://tracker.example/p.gif'], 'u1'),
    null
  );
  assert.equal(
    parseFeatureRequestImages(
      ['https://img.example.test/feedback/u1/../u2/x.webp'],
      'u1'
    ),
    null
  );
  assert.equal(parseFeatureRequestImages(Array(11).fill(own), 'u1'), null);

  const saved = process.env.CRON_SECRET;
  const call = (authorization?: string) =>
    rejectUnauthorizedCron(
      new Request('http://localhost', {
        headers: authorization ? { authorization } : {},
      })
    )?.status ?? 200;
  delete process.env.CRON_SECRET;
  assert.equal(call('Bearer '), 503);
  process.env.CRON_SECRET = 'cron-test-secret';
  assert.equal(call(), 401);
  assert.equal(call('Bearer cron-test-secreX'), 401);
  assert.equal(call('Bearer cron-test-secret-longer'), 401);
  assert.equal(call('Bearer cron-test-secret'), 200);
  if (saved === undefined) delete process.env.CRON_SECRET;
  else process.env.CRON_SECRET = saved;

  console.log(
    'PASS: image signatures, upload limits, comment and request input, own R2 images, cron secret.'
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

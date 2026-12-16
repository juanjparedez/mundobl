/**
 * Ficha /glosario/[slug]: el bloque "Términos relacionados" muestra primero
 * los enlaces editoriales (GlossaryTermRelation) en su orden, nunca un
 * término sin publicar ni la propia ficha, y completa con términos del mismo
 * país o categoría hasta seis.
 */
import assert from 'node:assert/strict';
import {
  getPublishedGlossaryTermBySlug,
  prisma as db,
} from '../src/lib/database';
import { assertLocalTestDatabase } from './assert-local-test-database';

assertLocalTestDatabase();
const prefix = `glossary-test-${Date.now()}`;

async function createTerm(
  name: string,
  options: { country?: string; category?: string; status?: string } = {}
) {
  return db.glossaryTerm.create({
    data: {
      slug: `${prefix}-${name}`,
      term: `${prefix} ${name}`,
      country: options.country ?? 'china',
      category: options.category ?? 'genreConcepts',
      meaning: name,
      context: name,
      status: options.status ?? 'PUBLISHED',
    },
  });
}

async function main() {
  try {
    const root = await createTerm('main');
    // Enlazados: de otro pais y categoria, para que solo los traiga la tabla.
    const linkedFirst = await createTerm('linked-b', {
      country: 'korea',
      category: 'fandom',
    });
    const linkedSecond = await createTerm('linked-a', {
      country: 'korea',
      category: 'fandom',
    });
    const linkedDraft = await createTerm('linked-draft', {
      country: 'korea',
      category: 'fandom',
      status: 'DRAFT',
    });
    const nearby = await createTerm('nearby');

    await db.glossaryTermRelation.createMany({
      data: [
        { fromTermId: root.id, toTermId: linkedDraft.id, sortOrder: 0 },
        { fromTermId: root.id, toTermId: linkedFirst.id, sortOrder: 1 },
        { fromTermId: root.id, toTermId: linkedSecond.id, sortOrder: 2 },
      ],
    });

    const data = await getPublishedGlossaryTermBySlug(root.slug);
    assert.ok(data, 'la ficha publicada existe');
    const slugs = data.relatedTerms.map((term) => term.slug);

    assert.deepEqual(
      slugs.slice(0, 2),
      [linkedFirst.slug, linkedSecond.slug],
      'los enlaces editoriales van primero y en su orden'
    );
    assert.ok(!slugs.includes(linkedDraft.slug), 'sin términos sin publicar');
    assert.ok(!slugs.includes(root.slug), 'sin la propia ficha');
    assert.ok(slugs.includes(nearby.slug), 'completa con términos cercanos');
    assert.equal(new Set(slugs).size, slugs.length, 'sin repetidos');
    assert.ok(slugs.length <= 6, 'como máximo seis');

    // Con seis o mas enlaces no hace falta completar.
    const extra = await Promise.all(
      [1, 2, 3, 4, 5, 6].map((n) =>
        createTerm(`extra-${n}`, { country: 'thailand', category: 'fandom' })
      )
    );
    await db.glossaryTermRelation.createMany({
      data: extra.map((term, index) => ({
        fromTermId: nearby.id,
        toTermId: term.id,
        sortOrder: index,
      })),
    });
    const full = await getPublishedGlossaryTermBySlug(nearby.slug);
    assert.deepEqual(
      full?.relatedTerms.map((term) => term.slug),
      extra.map((term) => term.slug)
    );

    console.log('test-glossary: OK');
  } finally {
    await db.glossaryTerm.deleteMany({
      where: { slug: { startsWith: prefix } },
    });
  }
}

main().finally(async () => {
  await db.$disconnect();
});

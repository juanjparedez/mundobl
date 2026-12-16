import assert from 'node:assert/strict';
import { prisma, getWatchableSeries } from '../src/lib/database';
import { assertLocalTestDatabase } from './assert-local-test-database';

/**
 * /ver carga todas las series mirables con sus relaciones en una sola
 * consulta. D1 acepta ~100 parametros por consulta: cuando el catalogo de
 * /ver paso de ~98 series (batch del 13/12/2026), la pagina dejo de abrir
 * (P2029). La base local usa el mismo adapter de D1, asi que el limite es
 * el mismo.
 */
const SERIES = Number(process.env.WATCHABLE_SERIES ?? 250);

async function main() {
  assertLocalTestDatabase();
  const runId = Date.now();
  const tag = await prisma.tag.create({ data: { name: `Ver ${runId}` } });
  const before = (await getWatchableSeries()).length;

  for (let i = 0; i < SERIES; i++) {
    await prisma.series.create({
      data: {
        title: `Ver ${runId} ${String(i).padStart(4, '0')}`,
        type: 'serie',
        origin: 'USER_EMBED',
        tags: { create: { tagId: tag.id } },
        seasons: {
          create: [2, 1].map((seasonNumber) => ({
            seasonNumber,
            episodeCount: 2,
            episodes: {
              create: [2, 1].map((episodeNumber) => ({
                episodeNumber,
                durationSeconds: 1500,
                embedPlatform: 'YouTube',
                embedUrl: `https://www.youtube.com/watch?v=${runId}${i}${seasonNumber}${episodeNumber}`,
              })),
            },
          })),
        },
      },
    });
  }

  const series = await getWatchableSeries();
  assert.equal(series.length, before + SERIES);
  const mine = series.filter((s) => s.title.startsWith(`Ver ${runId} `));
  assert.equal(mine.length, SERIES);
  // Orden por titulo, temporadas y capitulos en orden, relaciones completas.
  const titles = mine.map((s) => s.title);
  assert.deepEqual(titles, [...titles].sort());
  for (const s of mine) {
    assert.deepEqual(
      s.seasons.map((season) => season.seasonNumber),
      [1, 2]
    );
    for (const season of s.seasons)
      assert.deepEqual(
        season.episodes.map((e) => e.episodeNumber),
        [1, 2]
      );
    assert.equal(s.episodesWithEmbed, 4);
    assert.equal(s.tags.length, 1);
  }
  console.log(`getWatchableSeries OK con ${series.length} series`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());

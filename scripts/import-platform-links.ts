import { prisma } from '../src/lib/database';
import { externalWatchLinks } from '../src/lib/external-watch-links';
import {
  loadSeriesForSave,
  recordSeriesRevision,
} from '../src/lib/series-save';
import { platformLinks } from './data/platform-links-2026-12-18';

// Dry run by default. Revalidate the entire batch before the first write.
async function run() {
  const apply = process.argv.includes('--apply');
  const changes: Array<() => Promise<void>> = [];
  for (const [id, title, year, platform, url] of platformLinks) {
    const current = await loadSeriesForSave(prisma, id);
    if (
      !current ||
      current.title !== title ||
      current.year !== year ||
      current.origin !== 'CURATED' ||
      current.visibility !== 'VISIBLE'
    )
      throw new Error('Revisar ficha ' + id);
    const link = { platform, url, official: true };
    if (!externalWatchLinks([{ ...link, id }]).length)
      throw new Error('Destino inválido ' + id);
    const matches = current.watchLinks.filter(
      (w) =>
        w.platform.toLowerCase() === platform.toLowerCase() || w.url === url
    );
    const existing = matches[0];
    if (
      matches.length === 1 &&
      existing.official &&
      existing.platform === platform &&
      existing.url === url
    )
      continue;
    if (
      existing &&
      !(
        matches.length === 1 &&
        id === 475 &&
        existing.official &&
        existing.platform === platform &&
        existing.url.startsWith('https://wetv.vip/th/play/62ae399nhptatmm/')
      )
    )
      throw new Error('Conflicto ' + id);
    console.log(existing ? 'Actualizar' : 'Agregar', title, platform, url);
    changes.push(async () => {
      const locked = await prisma.series.updateMany({
        where: {
          id,
          editVersion: current.editVersion,
          origin: 'CURATED',
          visibility: 'VISIBLE',
        },
        data: { editVersion: { increment: 1 } },
      });
      if (!locked.count) throw new Error('Edición simultánea ' + id);
      await recordSeriesRevision(prisma, current, null, 'platform-links');
      if (existing) {
        await prisma.watchLink.update({
          where: {
            id: existing.id,
            seriesId: id,
            url: existing.url,
            official: true,
          },
          data: { url },
        });
      } else {
        await prisma.watchLink.create({ data: { seriesId: id, ...link } });
      }
    });
  }
  if (apply) for (const change of changes) await change();
  console.log(apply ? 'Aplicados' : 'Previstos', changes.length);
}
run()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());

/** Explicit production release for this curated batch. Dry-run by default. */
import { createHash } from 'node:crypto';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import {
  VER_BATCHES,
  verBatchArg,
  verContentBatch,
} from './data/ver-content-batch';
import {
  expectedApiPlayback,
  expectedPlaybackOf,
  expectedWatchPage,
  importWatchContentBatch,
  watchBatchVideoUrl,
} from '../src/lib/watch-content-batch';
import { verifyYouTubeVideosOfficial } from '../src/lib/channel-fetcher';
import { probeViaApi, type PlaybackProbe } from '../src/lib/playability';
import { parseEpisodeSource } from '../src/lib/episode-platforms';
import { verifyExternalEpisode } from '../src/lib/external-episode-source';
import { D1_PARAMETERS, findInChunks } from '../src/lib/d1-lists';

const sha = (value: string) => createHash('sha256').update(value).digest('hex');
const MAX_EVIDENCE_AGE_MS = 60 * 60_000;

async function main() {
  // Never load a database implicitly from .env or accept another database.
  // Run with: DATABASE_URL=d1:remote node --import ./scripts/db/runtime.mjs
  //   --import tsx scripts/publish-ver-content-batch.ts ...
  const PRODUCTION_D1 = '7846511e-b152-4380-945d-e1a285ce2759';
  if (
    process.env.DATABASE_URL !== 'd1:remote' ||
    process.env.CLOUDFLARE_D1_DATABASE_ID !== PRODUCTION_D1
  ) {
    throw new Error(
      'This release only targets the MundoBL production D1 (DATABASE_URL=d1:remote).'
    );
  }
  const args = process.argv.slice(2);
  if (
    args.some(
      (arg) =>
        arg !== '--apply' &&
        !arg.startsWith('--batch=') &&
        !arg.startsWith('--evidence=') &&
        !arg.startsWith('--plan=')
    )
  )
    throw new Error('Unknown argument');
  const batchName = verBatchArg(args);
  const evidencePath = args
    .find((arg) => arg.startsWith('--evidence='))
    ?.slice(11);
  const planPath = args.find((arg) => arg.startsWith('--plan='))?.slice(7);
  const apply = args.includes('--apply');
  if (!evidencePath || (apply && !planPath))
    throw new Error(
      'Provide --evidence=; --apply also requires the reviewed --plan=.'
    );
  const evidenceText = readFileSync(evidencePath, 'utf8');
  const evidence: {
    checkedAt: string;
    watchPages: PlaybackProbe[];
    api: PlaybackProbe[];
  } = JSON.parse(evidenceText);
  const age = Date.now() - Date.parse(evidence.checkedAt);
  if (!Number.isFinite(age) || age < 0 || age > MAX_EVIDENCE_AGE_MS)
    throw new Error(
      'Fresh successful verification from the last hour is required.'
    );
  const batch = verContentBatch(batchName);
  const expected = VER_BATCHES[batchName].videos;
  const expectedPlayback = expectedPlaybackOf(batch);
  const manifestHash = sha(JSON.stringify(batch));
  const allIds = batch.series.flatMap((series) =>
    series.episodes.map((ep) => ep.videoId)
  );
  if (
    allIds.length !== expected ||
    new Set(allIds).size !== expected ||
    evidence.watchPages.length !== expected ||
    evidence.api.length !== expected ||
    new Set(evidence.watchPages.map((p) => p.videoId)).size !== expected ||
    new Set(evidence.api.map((p) => p.videoId)).size !== expected ||
    allIds.some((id) => {
      // OK unless the manifest declares age-restricted/non-embeddable/geo.
      const expected = expectedPlayback.get(id) ?? 'OK';
      const api = evidence.api.find((p) => p.videoId === id);
      return (
        !api ||
        api.status !== expectedApiPlayback(expected) ||
        evidence.watchPages.find((p) => p.videoId === id)?.status !==
          expectedWatchPage(expected, api)
      );
    })
  ) {
    throw new Error('Evidence must cover every selected video successfully.');
  }
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) throw new Error('YOUTUBE_API_KEY required');
  const youtubeIds = batch.series
    .filter((s) => !s.platform || s.platform === 'YouTube')
    .flatMap((s) => s.episodes.map((e) => e.videoId));
  const channels = await verifyYouTubeVideosOfficial(youtubeIds);
  const probes = new Map<string, PlaybackProbe>();
  for (let offset = 0; offset < youtubeIds.length; offset += 50) {
    for (const probe of await probeViaApi(
      youtubeIds.slice(offset, offset + 50),
      key
    ))
      probes.set(probe.videoId, probe);
  }
  for (const series of batch.series.filter(
    (s) => s.platform && s.platform !== 'YouTube'
  )) {
    for (const episode of series.episodes) {
      const source = parseEpisodeSource(
        watchBatchVideoUrl(series, episode.videoId)
      );
      if (!source) throw new Error('Invalid source');
      const info = await verifyExternalEpisode(source);
      channels.set(episode.videoId, {
        videoId: episode.videoId,
        channelId: info.ownerId,
        channelTitle: info.channelName,
        channelUrl: info.channelUrl,
        official: true,
      });
      probes.set(episode.videoId, info.probe);
      series.imageUrl = info.thumbnailUrl;
    }
  }
  const { prisma, inSequence } = await import('../src/lib/database');
  const { caseVariants } = await import('../src/lib/text-match');
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const output = `backups/ver-release-${stamp}`;
  mkdirSync(output, { recursive: true });
  try {
    // D1 has no transactions: the dry-run writes nothing because
    // importWatchContentBatch only writes with apply=true, and the plan's
    // snapshot hash stops an apply if production changed since the review.
    const result = await inSequence(async (tx) => {
      // Each title can bind three case variants. Keep the snapshot stable
      // even if the same record matches more than one chunk.
      const rows = await findInChunks(
        batch.series,
        (entries) =>
          tx.series.findMany({
            where: {
              OR: entries.map((s) =>
                s.targetSeriesId
                  ? { id: s.targetSeriesId }
                  : { title: { in: caseVariants(s.title) } }
              ),
            },
            include: {
              seasons: {
                orderBy: { id: 'asc' },
                include: { episodes: { orderBy: { id: 'asc' } } },
              },
            },
            orderBy: { id: 'asc' },
          }),
        Math.floor(D1_PARAMETERS / 3)
      );
      const snapshot = [
        ...new Map(rows.map((row) => [row.id, row])).values(),
      ].sort((a, b) => a.id - b.id);
      const snapshotHash = sha(JSON.stringify(snapshot));
      const target = `d1/${PRODUCTION_D1}`;
      if (apply) {
        const plan: {
          target: string;
          manifestHash: string;
          snapshotHash: string;
          evidenceHash: string;
        } = JSON.parse(readFileSync(planPath!, 'utf8'));
        if (
          plan.target !== target ||
          plan.manifestHash !== manifestHash ||
          plan.snapshotHash !== snapshotHash ||
          plan.evidenceHash !== sha(evidenceText)
        )
          throw new Error(
            'The reviewed plan, evidence or production records changed; prepare a new dry-run.'
          );
      }
      const before = {
        series: await tx.series.count(),
        episodes: await tx.episode.count(),
      };
      // Scoped restore evidence, plus SeriesRevision written by the importer.
      // No user/account tables are exported, modified or sent to CI artifacts.
      writeFileSync(
        `${output}/before.json`,
        JSON.stringify({ before, snapshot }, null, 2),
        { flag: 'wx' }
      );
      const results = await importWatchContentBatch(
        tx,
        batch,
        channels,
        probes,
        new Map(evidence.watchPages.map((p) => [p.videoId, p])),
        apply
      );
      return {
        target,
        manifestHash,
        snapshotHash,
        evidenceHash: sha(evidenceText),
        evidenceCheckedAt: evidence.checkedAt,
        apply,
        before,
        results,
      };
    });
    writeFileSync(
      `${output}/${apply ? 'applied' : 'plan'}.json`,
      JSON.stringify(result, null, 2),
      { flag: 'wx' }
    );
    console.table(result.results);
    console.log(
      `${apply ? 'Applied to production' : 'Read-only production plan'}: ${output}/${apply ? 'applied' : 'plan'}.json`
    );
    // Writes go straight to D1: the Worker's page cache (/ver up to 6 h,
    // /ver/[id] longer) does not know. A deploy clears it (2026-12-13).
    if (apply)
      console.log(
        'Next: run the "Deploy producción" GitHub Action so /ver shows it now.'
      );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Release failed');
  process.exitCode = 1;
});

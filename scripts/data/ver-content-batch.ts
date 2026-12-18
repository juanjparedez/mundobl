import international from './ver-content-2026-12-18.json';
import asia from './ver-content-2026-12-17.json';
import yoyo from './ver-content-2026-12-17-yoyo.json';
import step from './ver-content-2026-12-15-step.json';
import decemberC from './ver-content-2026-12-15.json';
import initial from './ver-content-2026-10-24.json';
import expanded from './ver-content-youtube-expanded-2026-10-24.json';
import vimeo from './ver-content-vimeo-2026-10-24.json';
import more from './ver-content-2026-10-25.json';
import moreB from './ver-content-2026-10-25-b.json';
import december from './ver-content-2026-12-12.json';
import decemberB from './ver-content-2026-12-13.json';
import type {
  WatchBatchPlayback,
  WatchContentBatch,
} from '../../src/lib/watch-content-batch';

const PLAYBACK: readonly WatchBatchPlayback[] = [
  'AGE_RESTRICTED',
  'NOT_EMBEDDABLE',
  'GEO_BLOCKED',
];

/** The JSON stores playback as text: only the declared states are accepted. */
function playbackOf(value: unknown): WatchBatchPlayback | undefined {
  if (value === undefined) return undefined;
  const found = PLAYBACK.find((p) => p === value);
  if (!found) throw new Error(`Unknown playback: ${String(value)}`);
  return found;
}

/** Each release verifies and applies only its own videos. */
export const VER_BATCHES = {
  '2026-12-18': {
    videos: 52,
    build: (): WatchContentBatch => ({
      ...international,
      series: international.series.map((s) => {
        if (s.type !== 'serie' && s.type !== 'corto')
          throw new Error('Invalid type: ' + s.type);
        return { ...s, type: s.type };
      }),
    }),
  },
  '2026-12-17-yoyo': {
    videos: 45,
    build: (): WatchContentBatch => yoyo,
  },
  '2026-12-17': {
    videos: 41,
    build: (): WatchContentBatch => asia,
  },
  '2026-10-24': {
    videos: 115,
    build: (): WatchContentBatch => ({
      id: 'ver-2026-10-24-expanded',
      verifiedAt: '2026-10-24',
      series: [
        ...initial.series,
        ...expanded.series,
        ...vimeo.series.map((series) => ({
          ...series,
          platform: 'Vimeo' as const,
          type: 'corto' as const,
        })),
      ],
    }),
  },
  '2026-10-25': {
    videos: 125,
    build: (): WatchContentBatch => ({
      id: more.id,
      verifiedAt: more.verifiedAt,
      series: more.series,
    }),
  },
  '2026-10-25-b': {
    videos: 455,
    build: (): WatchContentBatch => ({
      id: moreB.id,
      verifiedAt: moreB.verifiedAt,
      series: moreB.series.map((series) => ({
        ...series,
        episodes: series.episodes.map((ep) => ({
          ...ep,
          playback: playbackOf('playback' in ep ? ep.playback : undefined),
        })),
      })),
    }),
  },
  '2026-12-12': {
    videos: 203,
    build: (): WatchContentBatch => ({
      id: december.id,
      verifiedAt: december.verifiedAt,
      series: december.series.map((series) => ({
        ...series,
        episodes: series.episodes.map((ep) => ({
          ...ep,
          playback: playbackOf('playback' in ep ? ep.playback : undefined),
        })),
      })),
    }),
  },
  '2026-12-13': {
    videos: 244,
    build: (): WatchContentBatch => ({
      id: decemberB.id,
      verifiedAt: decemberB.verifiedAt,
      series: decemberB.series,
    }),
  },
  '2026-12-15': {
    videos: 88,
    build: (): WatchContentBatch => decemberC,
  },
  '2026-12-15-step': {
    videos: 48,
    build: (): WatchContentBatch => step,
  },
} as const;

export type VerBatchName = keyof typeof VER_BATCHES;

/** Reads the required --batch= argument; there is no implicit default. */
export function verBatchArg(args: string[]): VerBatchName {
  const name = args.find((arg) => arg.startsWith('--batch='))?.slice(8);
  if (!name || !(name in VER_BATCHES)) {
    throw new Error(`Provide --batch=${Object.keys(VER_BATCHES).join('|')}.`);
  }
  return name as VerBatchName;
}

export function verContentBatch(name: VerBatchName): WatchContentBatch {
  return VER_BATCHES[name].build();
}

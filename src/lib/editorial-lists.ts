import type { RecommendationListSummary } from '@/types/community-library';
import type { CommunitySeries } from '@/types/community';

interface Selection {
  id: string;
  title: string;
  description: string;
  picks: [number, string, string][];
}

// Contenido editorial en español. El título protege contra IDs distintos en otras bases.
const selections: Selection[] = [
  {
    id: 'mundobl-primeros-amores',
    title: 'Primeros amores, tres formas de animarse',
    description:
      'Del malentendido en el aula al miedo de perder una amistad. Empezá por la comedia y dejá Phuket para el final.',
    picks: [
      [
        635,
        'My love mix-up!',
        'Una goma de borrar con un nombre escrito alcanza para enredar a toda la clase. La puerta de entrada más liviana de la lista.',
      ],
      [
        375,
        'Light on me',
        'Un chico que quiere hacer amigos se suma al consejo estudiantil. Mirá cómo cambia el sentido de los pequeños gestos entre los cuatro.',
      ],
      [
        295,
        'I told sunset about you',
        'Dos viejos amigos vuelven a encontrarse para preparar el ingreso a la universidad. El color y los silencios de Phuket cuentan tanto como sus conversaciones.',
      ],
    ],
  },
  {
    id: 'mundobl-misterios',
    title: 'Un caso por resolver y alguien en quien confiar',
    description:
      'Un médico forense, un abogado y un residente de guardia. En estas tres historias, enamorarse complica la investigación.',
    picks: [
      [
        546,
        'Manner of Death',
        'Empezá por el policial. Un forense cuestiona la causa de una muerte y siente una atracción incómoda por un sospechoso.',
      ],
      [
        368,
        'Laws of Attraction',
        'Seguí con un abogado que cambia de bando. La gracia está en decidir cuándo creerle y cuándo desconfiar de su sonrisa.',
      ],
      [
        547,
        'Triage',
        'Cerrá con una guardia que se repite. Cada vuelta le da a un médico una nueva oportunidad de salvar al mismo paciente.',
      ],
    ],
  },
  {
    id: 'mundobl-convivencia',
    title: 'Cuando compartir casa cambia las reglas',
    description:
      'Tres maneras de mirar la intimidad cotidiana, desde un alquiler en Manila hasta una casa del pasado en Chiang Mai.',
    picks: [
      [
        376,
        'Like in the movies',
        'Una deuda de alquiler convierte a dos vecinos en compañeros de departamento. Prestá atención a lo que cada uno puede decir fuera de casa.',
      ],
      [
        641,
        'My personal weatherman',
        'El pronóstico del tiempo se vuelve parte de la rutina de dos hombres que entienden su acuerdo de convivencia de maneras muy distintas.',
      ],
      [
        278,
        'I feel you linger in the air',
        'Un arquitecto aparece en otra época. La casa que conoce por su trabajo se llena de personas que hasta entonces solo podía imaginar.',
      ],
    ],
  },
];

export const editorialSeriesIds = selections.flatMap((s) =>
  s.picks.map(([id]) => id)
);
const publishedAt = '2026-12-15T12:00:00.000Z';

export function editorialLists(
  series: CommunitySeries[],
  search = ''
): RecommendationListSummary[] {
  const byId = new Map(series.map((row) => [row.id, row]));
  return selections
    .filter((s) => s.title.toLowerCase().includes(search.toLowerCase()))
    .flatMap(
      ({ id, title, description, picks }): RecommendationListSummary[] => {
        const items = picks.flatMap(([seriesId, expected, note], position) => {
          const row = byId.get(seriesId);
          if (!row || row.title.toLowerCase() !== expected.toLowerCase())
            return [];
          return [
            { seriesId, series: row, note, position, hasSpoilers: false },
          ];
        });
        if (items.length !== picks.length) return [];
        return [
          {
            id,
            title,
            description,
            items,
            itemCount: items.length,
            kind: 'STANDARD',
            visibility: 'PUBLIC',
            own: false,
            moderationHidden: false,
            revision: null,
            author: {
              id: 'mundobl-editorial',
              name: 'MundoBL',
              profileId: null,
              image: null,
            },
            createdAt: publishedAt,
            updatedAt: publishedAt,
            publishedAt,
            editorial: true,
          },
        ];
      }
    );
}

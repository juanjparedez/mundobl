import assert from 'node:assert/strict';
import { metaDescription } from '../src/lib/content-metadata';
import { localToUtcHHMM, utcToLocalHHMM } from '../src/lib/quiet-hours';
import { renderAnnouncementEmail } from '../src/lib/email-templates';
import {
  isTypeAllowedByPrefs,
  notificationReason,
  notificationSeriesId,
} from '../src/lib/notification-types';

// --- metaDescription ---
assert.equal(metaDescription(null), null);
assert.equal(metaDescription('   \n '), null);
assert.equal(metaDescription('Corta.\nDos lineas.'), 'Corta. Dos lineas.');
const long = 'Cher, un estudiante universitario en su último año, '.repeat(6);
const desc = metaDescription(long)!;
assert.ok(desc.length <= 158, `<= 158 chars, got ${desc.length}`);
assert.ok(desc.endsWith('…'));
assert.ok(!/\s…$/.test(desc), 'no space before the ellipsis');
assert.ok(long.startsWith(desc.slice(0, -1)), 'cut at a word boundary');

// --- Horario silencioso: local <-> UTC (Argentina = offset 180) ---
assert.equal(localToUtcHHMM('23:00', 180), '02:00');
assert.equal(localToUtcHHMM('08:30', 180), '11:30');
assert.equal(utcToLocalHHMM('02:00', 180), '23:00');
assert.equal(localToUtcHHMM('01:00', -420), '18:00'); // Bangkok, UTC+7
assert.equal(utcToLocalHHMM(localToUtcHHMM('07:15', -60), -60), '07:15');

// --- Anuncio: el Markdown sale con estilos inline ---
const { html } = renderAnnouncementEmail({
  title: 'Novedades',
  body: '## Titulo\n\nUn [link](https://mundobl.com.ar/x) y texto.\n\n- uno',
  unsubscribeUrl: 'https://mundobl.com.ar/api/email/unsubscribe?u=a&t=b',
  siteUrl: 'https://mundobl.com.ar',
});
assert.match(
  html,
  /<a style="color:#[0-9a-f]{6};[^"]*" href="https:\/\/mundobl\.com\.ar\/x"/
);
assert.match(html, /<h2 style="[^"]+">Titulo<\/h2>/);
assert.match(html, /<li style="[^"]+">uno<\/li>/);

// --- Por que llega cada aviso y su serie (src/lib/notification-types.ts) ---
{
  assert.equal(notificationReason('air_day'), 'followedSeries');
  assert.equal(notificationReason('admin_comment'), 'staff');
  assert.equal(notificationReason('achievement_unlocked'), 'achievement');
  assert.equal(notificationReason('algo_nuevo'), 'other');

  // Dia de estreno: la serie va al principio del refId.
  assert.equal(
    notificationSeriesId({
      type: 'air_day',
      refId: '712:2026-12-14',
      linkPath: '/series/712-ao-midori',
    }),
    712
  );
  assert.equal(
    notificationSeriesId({
      type: 'season_added',
      refId: '55',
      linkPath: '/series/104',
    }),
    104
  );
  assert.equal(
    notificationSeriesId({
      type: 'episode_available',
      refId: '9:1x1-1x2:2',
      linkPath: '/ver/9-x?ep=1x1',
    }),
    9
  );
  // Una noticia lleva a /noticias; un comentario de moderacion no se "deja
  // de seguir" desde el aviso.
  assert.equal(
    notificationSeriesId({
      type: 'news_published',
      refId: '3',
      linkPath: '/noticias/3',
    }),
    null
  );
  assert.equal(
    notificationSeriesId({
      type: 'admin_comment',
      refId: '121',
      linkPath: '/series/5',
    }),
    null
  );

  const allOn = {
    notifySeasonAdded: true,
    notifyAirDay: true,
    notifyContentAdded: true,
    notifyReviewPublished: true,
    notifyCommentReply: true,
    notifyAdminComments: true,
    notifyAchievements: true,
  };
  assert.equal(isTypeAllowedByPrefs(allOn, 'air_day'), true);
  // El dia de estreno tiene su propio interruptor, separado de temporadas.
  assert.equal(
    isTypeAllowedByPrefs({ ...allOn, notifyAirDay: false }, 'air_day'),
    false
  );
  assert.equal(
    isTypeAllowedByPrefs({ ...allOn, notifyAirDay: false }, 'season_added'),
    true
  );
  assert.equal(
    isTypeAllowedByPrefs(
      { ...allOn, notifyAchievements: false },
      'achievement_unlocked'
    ),
    false
  );
  assert.equal(
    isTypeAllowedByPrefs(
      { ...allOn, notifyAdminComments: false },
      'admin_comment'
    ),
    false
  );
  // Sin interruptor (p. ej. respuesta a tu soporte): siempre llega.
  assert.equal(
    isTypeAllowedByPrefs(
      { ...allOn, notifyCommentReply: false },
      'support_reply'
    ),
    true
  );
}

console.log(
  'notification quality: meta description, quiet hours, email markdown, notification reasons ok'
);

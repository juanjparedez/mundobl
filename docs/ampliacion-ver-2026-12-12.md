# Ampliación de /ver — 12/12/2026

Lote `scripts/data/ver-content-2026-12-12.json`: **13 títulos, 132 capítulos, 203 videos**. Todas son fichas existentes del catálogo (temporada 1 cargada a mano, sin videos ni títulos), sin altas nuevas ni canales nuevos. Primeras series coreanas de Lovememory y vietnamitas de O2 con capítulos completos.

| Ficha                                    | País | Capítulos (videos) | Canal           | Nota                                                   |
| ---------------------------------------- | ---- | -----------------: | --------------- | ------------------------------------------------------ |
| 70 — Big Dragon                          | TH   |             8 (32) | Star Hunter     | EP7 parte 4/4 +18 (declarada)                          |
| 588 — Midnight Series: Moonlight Chicken | TH   |             8 (32) | GMMTV           | 4 partes por capítulo                                  |
| 216 — Future                             | TH   |             6 (25) | Rookie Thailand | EP.0 (precuela) fuera: la ficha tiene 6                |
| 166 — Don't say no                       | TH   |            12 (12) | MeMindY         |                                                        |
| 31 — Ai long Nhai                        | TH   |            12 (12) | MFlow           | el especial de 2 h queda fuera                         |
| 328 — Kiseki chapter 2: In Tokio         | TH   |             6 (12) | 9NAA Channel    | subidas estándar; las «Full Version» son para miembros |
| 587 — Mission to the moon                | TH   |            30 (30) | Kongthup        | EP14–15 en el canal, fuera de la playlist              |
| 90 — Boys mate                           | KR   |              6 (6) | Lovememory      |                                                        |
| 714 — Never ending story                 | KR   |              6 (6) | Lovememory      |                                                        |
| 291 — Sweet blood                        | KR   |              8 (8) | Lovememory      |                                                        |
| 468 — Love hurts                         | KR   |              8 (8) | Lovememory      |                                                        |
| 41 — Awaiting dawn                       | VN   |            14 (14) | O2 Production   |                                                        |
| 700 — Nation's brother                   | VN   |              6 (6) | O2 Production   |                                                        |

## Cómo se eligió

- Se listaron las 7.649 playlists de los 49 canales oficiales con ID en `official-channels.ts` (Data API, 12/12) y se cruzaron con las fichas de producción sin videos.
- Por video: canal igual al del manifiesto, ≥300 s, público, insertable, sin bloqueo en AR/MX/ES/CL/CO/PE/US. Lo +18 se declara con `playback`, como en el lote del 25/10.
- Página anónima desde Argentina (navegador del equipo de Juanjo, 22:01 UTC): 202 OK, 1 +18 esperado, 5 solo para miembros (Twisted Tie, excluida entera).
- Ensayo en una SQLite descartable con las 13 fichas como están en producción (temporada 1, capítulos 1..N vacíos): dry-run sin escrituras, apply suma 203 videos, repetir es no-op.

## Excluidos

- **Twisted Tie** (Strongberry): los 5 capítulos son para miembros «Gold».
- **Love Sea** (MeMindY): falta el EP8 en el canal.
- **Opposites attract** (Lovememory): EP6 y EP7 en un solo video.
- **Fake Buddies** (GND): EP1 dura 292 s, debajo del mínimo.
- **The nameless season** (GND): la ficha tiene la temporada cargada como 3; el importador solo completa la temporada 1.
- **Fourever You 2**, **Seven Project**, **Anti reset** (Wabi Sabi, VBL): bloqueados en mercados núcleo. **Fight for you** y **Eternal butler** (VBL): EP1–3 bloqueados.
- **Even Sun**, **Love in translation**, **Laws of Attraction**, **Flower boy**, **Class crush crisis**: el canal solo tiene clips o resúmenes.

## Publicar

Igual que los lotes anteriores, desde la PC con la clave de YouTube y la D1 de producción:

1. Evidencia nueva (menos de una hora) con `import-ver-content-batch.ts --batch=2026-12-12` contra una copia local.
2. `publish-ver-content-batch.ts --batch=2026-12-12 --evidence=...` (dry-run), revisar el plan y repetir con `--plan=... --apply`.

Después del `--apply`, correr **Deploy producción**: el script escribe directo en D1 y `/ver` sigue mostrando su copia en caché (hasta 6 h; las fichas `/ver/[id]`, más). El 13/12 los 13 títulos quedaron en D1 pero `/ver` seguía mostrando 80 hasta el deploy.

Comandos usados el 13/12 (PowerShell, una línea cada uno): `npx prisma generate` después de `npm ci`; la verificación con `npx tsx scripts/import-ver-content-batch.ts --batch=2026-12-12` (con `DATABASE_URL=file:./local.db`, escribe la evidencia aunque no haya base local); y la publicación con `DATABASE_URL=d1:remote`, `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_D1_DATABASE_ID`, `CLOUDFLARE_D1_TOKEN` y `node --env-file=.env --import ./scripts/db/runtime.mjs --import tsx scripts/publish-ver-content-batch.ts ...`.

No certifica subtítulos en español. La disponibilidad puede cambiar.

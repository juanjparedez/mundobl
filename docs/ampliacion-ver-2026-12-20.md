# Ampliación de /ver · 20 de diciembre de 2026

Cuatro lotes con **45 fichas del catálogo** que no tenían videos: 1.692 videos de canales oficiales. No hay fichas nuevas, canales nuevos ni migraciones. Con los cuatro publicados, /ver pasa de 152 a 197 títulos.

Los cruces anteriores comparaban el título de la ficha con el de la playlist completo, y se perdían playlists como «NOT ME เขา...ไม่ใช่ผม». Esta vez se buscó el título dentro del nombre de la playlist, en las 8.625 playlists de los canales con ID en `official-channels.ts`.

| Lote         | Títulos | Videos | Contenido                                                                                                                                                                                                                      |
| ------------ | ------: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 2026-12-20-a |      10 |    428 | GMMTV: Still 2gether, Baker Boys, Be My Favorite, Boys in Love, Cat for Cash, Dangerous Romance, Dare You to Death, Enchanté, Fish Upon the Sky, Head 2 Head                                                                   |
| 2026-12-20-b |      10 |    416 | GMMTV: Kidnap, Dark Blue Kiss, When Oranges Fall, Peach and Me, Unlucky Bae, Me and Thee, Melody of Secrets, Memoir of Rati, Weirdo-101, My Golden Blood                                                                       |
| 2026-12-20-c |       9 |    440 | GMMTV: My Romance Scammer, My School President, Not Me, Only Boo!, Only Friends, Good Boy, Perfect 10 Liners, Revamp, Gunshot                                                                                                  |
| 2026-12-20-d |      16 |    408 | SOTUS y SOTUS S (GMMTV), Advance Bravely (Huace), Bed Friend y The Middleman's Love (Mandee), Ben X Jim (Regal), Calculating Love (Mind Trio), Dirty Rainbows (Wayufilm), Doctor's Mine (Kongthup), Eternal Butler y Fight for You (GTV Drama), Goddess Bless You From Death y Class Crush Crisis (CHANGE2561), Knot (MFlow), Pit Babe (CHANGE2561), Rainbow Lagoon (Wayufilm) |

GMMTV sube cada capítulo en cuatro partes; el importador las carga como partes sobre los capítulos ya creados a mano, sin mover sus IDs.

## Casos con aviso

- **Doctor's Mine**: la versión UNCUT es solo para miembros. Entra la versión normal del mismo canal, bloqueada en España (declarada `GEO_BLOCKED`). Dos partes además tienen restricción de edad.
- **Only Friends** (2 partes) y **Bed Friend** (5 partes): restricción de edad declarada. Se miran en YouTube con sesión iniciada.
- **Gunshot**: al aire, entran los capítulos 1 a 4 de 10.
- **Calculating Love**: YouTube tiene 7 capítulos («Ep.7 (Final)»); la ficha tenía 6 y se agrega el 7. Revisar la cantidad en la ficha.
- **Eternal Butler** y **Fight for You**: se usan las playlists de GTV Drama. Las de VBL Series están bloqueadas en tres mercados.
- **My Golden Blood** (626): la ficha no tiene país. El manifiesto declara Tailandia, pero solo se usa en fichas nuevas.

## Excluidos

- Bloqueados en Argentina y casi todo el mercado núcleo: Bad Buddy, A Boss and a Babe, Cherry Magic (TH), Never Let Me Go, A Dog and a Plane, Match Point, You Maniac, My Love Mix-Up! (TH) y 2gether (GMMTV); Duang With You y Mr. Fanboy (Mandee).
- **Flirt Milk**: falta la parte 3 del EP9.
- **Naughty Babe**: Mandee publicó del EP1 al EP8. La ficha dice 12; revisar cuántos capítulos tiene.
- **Precise Shot**: falta el EP18 en YoYo Spanish.
- **B X J Forever**: solo está el «Reel Cut», una versión resumida.
- **Love Sea**: sigue faltando el EP8.
- Playlists mezcladas con resúmenes, reacciones o dos temporadas que piden curaduría a mano: Check Out, Skinship, My Bromance 2, Knock Out, Me and Who y Nour.
- Coincidencias de nombre con otras obras (Hidden Love, Reset, Secret, Night Dream, Our Youth y otras): descartadas.

## Comprobaciones

- Por video (Data API, 20/12): canal oficial, al menos 5 minutos, público, sin directos y sin bloqueo en AR, MX, CL, CO ni PE. Capítulos consecutivos desde el 1 y partes completas.
- Página anónima desde Argentina: dos videos por título (el primero y el último). Solo Doctor's Mine UNCUT dio «solo para miembros». La comprobación de los 1.692 videos es parte de la publicación.
- Ensayo en una SQLite descartable con las 45 fichas como en producción (temporada 1 con capítulos vacíos): cada lote suma lo declarado, repetir no agrega nada y `getWatchableSeries` pasa de 0 a 45. La página anónima se dio por coincidente en el ensayo.

## Publicar

Seguir el [procedimiento de diciembre](ampliacion-ver-2026-12-12.md) con cada lote por separado: `--batch=2026-12-20-a`, `-b`, `-c` y `-d`. La evidencia anónima va a una página cada ~3,5 s: unos 25 minutos por lote, dentro de la hora de validez. Publicar cada lote antes de empezar la evidencia del siguiente.

Después del último `--apply`, un solo **Deploy producción**. Comprobar /ver con 197 títulos, las cuatro partes de un capítulo de GMMTV, el aviso de España en Doctor's Mine y el +18 de Only Friends.

No certifica subtítulos en español. La disponibilidad puede cambiar.

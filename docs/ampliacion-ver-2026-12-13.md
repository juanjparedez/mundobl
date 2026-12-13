# Ampliación de /ver — 2026-12-13

Lote `scripts/data/ver-content-2026-12-13.json`: **7 series, 110 capítulos, 244 videos**: 5 nuevas en el catálogo y 2 que ya tenían ficha pero ningún video (búsqueda por título y título original en D1 el 13/12).

| Serie                     | País | Año  | Capítulos (videos) | Canal                            |
| ------------------------- | ---- | ---- | -----------------: | -------------------------------- |
| The Ex-Morning            | TH   | 2025 |            10 (40) | GMMTV                            |
| The Trainee               | TH   | 2024 |            12 (48) | GMMTV                            |
| Two Worlds                | TH   | 2024 |            10 (40) | Kongthup Production              |
| Burnout Syndrome          | TH   | 2025 |            10 (40) | GMMTV                            |
| That Summer               | TH   | 2025 |            10 (40) | GMMTV                            |
| My stand-in (ficha 649)   | TH   | 2024 |            12 (12) | iQIYI Unlabeled (canal nuevo)    |
| Revenged love (ficha 861) | CN   | 2025 |            24 (24) | 逆愛 Revenged Love (canal nuevo) |

Cada capítulo está completo (en 4 partes o en un solo video), todos públicos, insertables y sin bloqueo en AR/MX/ES/CL/CO/PE/US (API de YouTube, 13/12). Las 5 series nuevas se crean como fichas `WATCHABLE_ONLY`; My stand-in y Revenged love reciben los videos en su ficha existente.

Se suman a `src/lib/official-channels.ts` dos canales oficiales: iQIYI Unlabeled y el canal oficial de 逆愛 Revenged Love.

## Publicar

Mismos pasos que el lote del 12/12 (ver `docs/ampliacion-ver-2026-12-12.md`), con `--batch=2026-12-13`, y después **Deploy producción** para que `/ver` lo muestre.

# Fuentes de la guía de plataformas

Revisión editorial: 2026-12-12 (antes 2026-10-12). Navegador desde Argentina, sin sesión. Datos en la tabla `StreamingPlatform` (D1), editables en `/admin/plataformas` (solo ADMIN). La migración `0004_streaming_platforms.sql` cargó la revisión del 12/12.
Esta guía no es una cotización ni un sistema de precios en tiempo real.

| Plataforma  | Fuente oficial                                    | Resultado observado en web                                                                                                                            |
| ----------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| GagaOOLala  | https://www.gagaoolala.com/en/plans               | 12/12: sin cambios. USD 4,99 / 1 mes; 13,99 / 3; 23,99 / 6; 43,99 / 12. Tarjeta de crédito/débito. País no indicado junto a la oferta.                |
| Viki        | https://www.viki.com/pass                         | 12/12: sin cambios. Standard USD 4,99 mensual / 49,99 anual; Plus USD 9,99 mensual / 99,99 anual. Impuestos aparte. Cobro en USD aun desde AR.        |
| Netflix     | https://help.netflix.com/es/node/24926            | 12/12: sin cambios. Selector Argentina: Básico ARS 8.999; Estándar 14.999; Premium 19.999 por mes. Miembro extra ARS 5.399. Pueden sumarse impuestos. |
| iQIYI       | https://www.iq.com/                               | 12/12: la página de compra VIP da 404 sin sesión; precio regional sin confirmar.                                                                      |
| WeTV        | https://wetv.vip/                                 | 12/12: la página VIP da 404 sin sesión; precio regional sin confirmar.                                                                                |
| YouTube     | https://support.google.com/youtube/answer/6304294 | Membresías por canal; precio depende de país y canal de compra. Sin tarifa universal.                                                                 |
| Heavenly    | https://heavenly.tv/                              | 12/12: sin precios visibles sin sesión. Membresías y compras individuales.                                                                            |
| Bilibili TV | https://www.bilibili.tv/                          | Oferta regional; no se confirmó precio comparable.                                                                                                    |
| Crunchyroll | https://www.crunchyroll.com/es/premium            | 12/12, AR: Fan ARS 5.199/mes o 37.399/año; Mega Fan ARS 6.099/mes o 43.899/año. Más impuestos. Tiene anime BL del catálogo.                           |

GagaOOLala y Viki se revisaron renderizados en navegador; los resultados de búsqueda y el HTML sin JavaScript mostraban cifras distintas o incompletas. Netflix devolvió euros en un extractor: solo se registró la vista que identificaba explícitamente Argentina. Vimeo On Demand cerró el 20/11/2026 (su FAQ lo confirma) y salió de la guía. Prime Video muestra ARS 7.999/mes en AR, pero no se agregó: no hay series del catálogo con enlace oficial ahí. No inferir país por la moneda ni por la ubicación del lector. No hubo compras ni altas de servicios.

## Cómo actualizar

1. Abrir la fuente oficial y revisar país, moneda, canal, duración y condiciones. No usar fragmentos de buscadores como prueba del precio vigente.
2. Registrar importe total del período, no un promedio mensual que oculte el pago anual. No convertir USD a ARS sin fecha, tipo de cambio y tratamiento impositivo explícitos.
3. Cargar el cambio en `/admin/plataformas`. Actualizar "Revisado el" solo para las fuentes efectivamente revisadas. Si no se puede confirmar el precio, usar "Consultar en la plataforma": el admin descarta los planes y no queda ningún importe viejo como vigente. Nunca cargar una estimación.
4. Dejar la región en "Global" cuando la propia fuente no identifique el país. "Precio verificado" significa observado en esa consulta, no válido universalmente.
5. Revisar términos y disponibilidad del título antes de recomendar una contratación. No prometer universalmente subtítulos, versiones, resolución ni acceso sin restricciones regionales.
6. Guardar actualiza `/plataformas` al instante (invalida su caché); no hace falta deploy. Si se cambia código de la guía, ejecutar `node scripts/test-platform-guide.mjs`, `npx tsx scripts/test-streaming-platforms.ts`, lint y type-check antes de integrar.
7. Una plataforma que deja de existir se oculta (switch "Visible") o se elimina desde el admin.

## Independencia y acuerdos

Los enlaces publicados son enlaces oficiales ordinarios. No hay un acuerdo de afiliación confirmado en esta implementación: no se atribuyen comisiones ni se agregan etiquetas de afiliado. Cualquier acuerdo futuro requiere condiciones documentadas y divulgación visible; no debe alterar la precedencia del catálogo curado ni garantizar exposición editorial.

Próximo insumo comercial: audiencia real, clics salientes agregados, propuesta concreta y condiciones de atribución/pago. Los precios al consumidor no determinan la comisión de un partnership. Este cambio no incorpora seguimiento adicional, suscripciones ni costos externos.

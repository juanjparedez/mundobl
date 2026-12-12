-- Pasa docs/pendientes.md (revisado el 2026-12-12) al tablero del equipo:
-- desde aca el unico backlog es /admin/feedback. Tareas del equipo
-- (official = 1, sin autor), todas en BACKLOG para priorizarlas juntos.
--
-- Solo inserta si la base ya tiene usuarios (produccion). Una base nueva
-- (local, pruebas, o la que se migra para restaurar un volcado de datos con
-- scripts/db/restore-local.mjs) queda vacia: si no, el volcado chocaria con
-- estos ids.

INSERT INTO "FeatureRequest" ("title", "description", "type", "category", "status", "priority", "official", "stage", "discipline", "createdAt", "updatedAt")
SELECT * FROM (VALUES
('Glosario: comentarios, votos y vistas',
 'GlossaryTerm no tiene viewCount ni relación con Comment/ratings. Prioridad baja por tráfico.',
 'feature', 'FRONTEND', 'OPEN', 'LOW', 1, 'BACKLOG', 'PRODUCT', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Editor de guionistas',
 'Existen Writer/SeriesWriter y la ficha pública, pero no hay pantalla admin ni API para cargar créditos. Baja prioridad (decisión de Juanjo, 28/10).',
 'feature', 'BACKEND', 'OPEN', 'LOW', 1, 'BACKLOG', 'DEV', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Múltiples visionados (rewatch)',
 'ViewStatus guarda un estado por entidad; no hay modelo de vueltas.',
 'feature', 'BACKEND', 'OPEN', 'MEDIUM', 1, 'BACKLOG', 'PRODUCT', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Importación que corrija datos existentes',
 'api/user/account/import es solo merge: no reemplaza marcas ni resuelve conflictos. Tampoco hay importación por título, CSV o texto libre. Baja prioridad (decisión de Juanjo, 28/10).',
 'feature', 'BACKEND', 'OPEN', 'LOW', 1, 'BACKLOG', 'DEV', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Resumen anual ("tu año")',
 'Existe el resumen mensual (MonthlyRecap); el anual no.',
 'feature', 'FRONTEND', 'OPEN', 'MEDIUM', 1, 'BACKLOG', 'PRODUCT', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Confirmar en los logs del Worker que salen correos, push y noticias',
 'RESEND_API_KEY, EMAIL_FROM, EMAIL_REPLY_TO, VAPID_PRIVATE_KEY, GEMINI_API_KEY y YOUTUBE_API_KEY se cargaron el 27/11 y entraron con el deploy de las 07:04 UTC. Falta ver en los logs que salgan correos y push y que la tarea news vuelva a traer noticias (no entraba ninguna desde el 3/11).',
 'task', 'INFRA', 'OPEN', 'HIGH', 1, 'BACKLOG', 'DEV', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Pasar las 17 imágenes que quedan en Supabase a R2',
 '17 series siguen con imageUrl/imageThumbUrl en Supabase Storage. Correr scripts/migrate-images-to-r2.ts cuando Supabase vuelva a servir (17/12). Después se pueden borrar las claves de Supabase.',
 'task', 'INFRA', 'OPEN', 'MEDIUM', 1, 'BACKLOG', 'DEV', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Limpiar restos de Vercel y secrets viejos del Worker',
 'El Worker conserva secrets que ya no usa (DATABASE_URL, DIRECT_URL, PROJECT_VERCEL_URL, NX_DAEMON, TURBO_*) y el proyecto mundobl de Vercel sigue existiendo. El código todavia lee VERCEL_* y PROJECT_VERCEL_URL (runtime-health.ts, build-metadata.ts, /admin/info).',
 'task', 'INFRA', 'OPEN', 'MEDIUM', 1, 'BACKLOG', 'DEV', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Activar Web Analytics de Cloudflare',
 'NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN está vacío, asi que Web Analytics sigue apagado.',
 'task', 'INFRA', 'OPEN', 'LOW', 1, 'BACKLOG', 'DEV', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Revisar las noticias propuestas en /admin/noticias',
 'Al 27/11 había 164 propuestas en estado REVIEW esperando revisión editorial.',
 'task', 'CATALOG', 'OPEN', 'MEDIUM', 1, 'BACKLOG', 'PRODUCT', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Escribir más reseñas editoriales',
 'Solo 2 series tienen review cargada.',
 'task', 'CATALOG', 'OPEN', 'LOW', 1, 'BACKLOG', 'PRODUCT', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Completar videos de /ver: Craving You, Fight for You y Eternal Butler',
 'Craving You (ficha 140) tiene 0 videos: falta el minuto donde empieza el EP2 para partir el video. Fight for You y Eternal Butler (VBL) tienen 0 videos: EP1-3 bloqueados en los siete mercados y el resto para miembros. Detalle en docs/ampliacion-ver-2026-10-25.md.',
 'task', 'CATALOG', 'OPEN', 'LOW', 1, 'BACKLOG', 'PRODUCT', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Cargar obras de Dailymotion de canales oficiales',
 'El embed funciona sin Player ID (embed clásico), pero prod tiene 0 episodios Dailymotion. Falta cargar obras de canales oficiales verificados (official-video-publishers.ts).',
 'task', 'CATALOG', 'OPEN', 'LOW', 1, 'BACKLOG', 'PRODUCT', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Decidir si se reactivan las fuentes de noticias pausadas',
 'Mundo Asia, CafeBL y BLTai están pausadas en news-source-policy.ts.',
 'decision', 'CATALOG', 'OPEN', 'LOW', 1, 'BACKLOG', 'PRODUCT', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Pruebas manuales pendientes: compartir en el celular y caché de patrocinio',
 'Nunca se probaron: la hoja nativa de compartir en un teléfono real y el ciclo de caché HTTP al públicar/ocultar patrocinio. Tampoco se investigó el error de hidratación React #418 visto el 12/10.',
 'task', 'FRONTEND', 'OPEN', 'MEDIUM', 1, 'BACKLOG', 'QA', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Configurar los medios de patrocinio y mostrar /apoyar',
 '/apoyar sigue oculto: falta configurar las cuentas de Cafecito/Ko-fi.',
 'task', 'GENERAL', 'OPEN', 'LOW', 1, 'BACKLOG', 'PRODUCT', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
)
WHERE EXISTS (SELECT 1 FROM "User");

-- Tareas internas del equipo (2026-12-13): epica de patrocinio con sus
-- subtareas, revision de estadisticas y tareas de organizacion del equipo.
-- Todas official = 1 (internas: nunca salen en /feedback), sin autor (se ven
-- como "Equipo MundoBL") y sin responsable: se asignan desde el tablero.
--
-- Igual que 0003: solo toca bases con usuarios (produccion). Una base nueva o
-- la que se migra para restaurar un volcado queda vacia.

-- 1. La tarea suelta de patrocinio pasa a ser la epica.
UPDATE "FeatureRequest"
SET "title" = 'Activar patrocinio en MundoBL',
    "type" = 'epic',
    "priority" = 'MEDIUM',
    "description" = 'Objetivo: que /apoyar quede publicado con medios reales para recibir apoyo. El código ya está: /apoyar y /admin/patrocinio (borrador/publicar, medios tipo enlace o transferencia) existen y están ocultos. Lo que falta no es código: cuentas, decisiones, textos, cargar los medios y probar. Ver las subtareas.',
    "acceptanceCriteria" = '- /apoyar visible en producción con al menos un medio que funciona.
- Textos revisados por Flor.
- Publicar y ocultar probado en producción (la caché no deja la página vieja).',
    "aiContext" = 'Código: src/lib/support-repository.ts, src/lib/support-input.ts (isSupportOwner: rol ADMIN y email en ADMIN_EMAILS), src/app/(app)/apoyar, src/app/(app)/admin/patrocinio. Sin pagos integrados, a propósito: solo enlaces y datos de transferencia.',
    "updatedAt" = CURRENT_TIMESTAMP
WHERE "official" = 1
  AND "title" = 'Configurar los medios de patrocinio y mostrar /apoyar';

-- Si esa tarea ya no estaba (borrada o renombrada), se crea la epica.
INSERT INTO "FeatureRequest" ("title", "description", "type", "category", "status", "priority", "official", "stage", "discipline", "createdAt", "updatedAt")
SELECT 'Activar patrocinio en MundoBL',
       'Objetivo: que /apoyar quede publicado con medios reales para recibir apoyo. El código ya está; falta crear cuentas, decidir, escribir textos, cargar los medios y probar. Ver las subtareas.',
       'epic', 'GENERAL', 'OPEN', 'MEDIUM', 1, 'BACKLOG', 'PRODUCT', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User")
  AND NOT EXISTS (
    SELECT 1 FROM "FeatureRequest"
    WHERE "official" = 1 AND "type" = 'epic' AND "title" = 'Activar patrocinio en MundoBL'
  );

-- 2. Subtareas de la epica.
INSERT INTO "FeatureRequest" ("title", "description", "acceptanceCriteria", "type", "category", "status", "priority", "official", "stage", "discipline", "parentId", "createdAt", "updatedAt")
SELECT v.*, e."id", CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
FROM (VALUES
('Decidir a nombre de quién van las cuentas y para qué se usa el dinero',
 'Antes de abrir cuentas: titular (Juanjo, Flor o ambos), y qué se cubre con lo que entre (hosting, dominio, tiempo). Dejarlo escrito en un comentario de esta tarea.',
 '- Decisión anotada en esta tarea.', 'decision', 'GENERAL', 'OPEN', 'HIGH', 1, 'READY', 'PRODUCT'),
('Crear las cuentas de Cafecito y Ko-fi',
 'Cafecito para Argentina (pesos) y Ko-fi para el resto (la mayoría del tráfico no es de AR). Usar el titular que se decidió.',
 '- Las dos cuentas creadas y verificadas.
- Enlaces públicos anotados en esta tarea.', 'task', 'GENERAL', 'OPEN', 'HIGH', 1, 'BACKLOG', 'PRODUCT'),
('Escribir los textos de /apoyar',
 'Título, texto corto de por qué apoyar y el mensaje de agradecimiento. Tono MundoBL, sin presionar. En español; las traducciones salen después.',
 '- Textos listos en un comentario de esta tarea.', 'task', 'GENERAL', 'OPEN', 'MEDIUM', 1, 'BACKLOG', 'DESIGN'),
('Dar acceso a /admin/patrocinio a quien carga los medios',
 'Editar patrocinio pide rol ADMIN y que el email esté en ADMIN_EMAILS (variable del Worker en producción). Juanjo agrega el email de Flor ahí o carga él los medios.',
 '- Quien carga los medios puede abrir /admin/patrocinio y guardar un borrador.', 'task', 'INFRA', 'OPEN', 'MEDIUM', 1, 'BACKLOG', 'DEV'),
('Cargar los medios en /admin/patrocinio y publicar',
 'Cargar los enlaces de Cafecito y Ko-fi y los textos, revisar el borrador y publicar.',
 '- /apoyar visible con los dos medios y los textos nuevos.', 'task', 'GENERAL', 'OPEN', 'MEDIUM', 1, 'BACKLOG', 'PRODUCT'),
('Probar publicar y ocultar /apoyar en producción',
 'Publicar, abrir /apoyar en una ventana privada y en el celular, ocultar y volver a abrir. Revisar que el menú muestre u oculte el acceso y que la caché no deje la versión vieja.',
 '- Publicar y ocultar se ven bien en compu y celular.
- Si algo falla, reportarlo como bug con pasos.', 'task', 'FRONTEND', 'OPEN', 'MEDIUM', 1, 'BACKLOG', 'QA')
) AS v
JOIN "FeatureRequest" e
  ON e."official" = 1 AND e."type" = 'epic' AND e."title" = 'Activar patrocinio en MundoBL'
WHERE EXISTS (SELECT 1 FROM "User");

-- 3. Estadisticas y organizacion del equipo.
INSERT INTO "FeatureRequest" ("title", "description", "acceptanceCriteria", "aiContext", "type", "category", "status", "priority", "official", "stage", "discipline", "createdAt", "updatedAt")
SELECT * FROM (VALUES
('Revisar inconsistencias entre estadísticas de admin y públicas',
 'Las estadísticas de /admin/stats y /estadisticas siguen sin coincidir. Primero medir, después tocar código: anotar qué número difiere, en qué pantalla y por cuánto.',
 '- Lista de diferencias con número de cada pantalla y causa.
- Para cada una: es diferencia esperada (alcance distinto) o bug.
- Los bugs se arreglan con prueba en scripts/test-public-statistics-consistency.ts.',
 'Públicas: src/lib/public-stats.ts y src/lib/statistics-scope.ts (excluyen al equipo: ADMIN/MODERATOR/COLLABORATOR y cuentas bloqueadas). Admin: src/lib/admin-statistics.ts y StatsClient.tsx (incluyen a todos). Antecedente: docs/auditoria-estadisticas-2026-10-31.md. Ojo con ViewStatus: VISTA (terminada) vs VIENDO (en curso). Consultar ViewStatus por status y rol antes de cambiar código.',
 'task', 'BACKEND', 'OPEN', 'HIGH', 1, 'READY', 'DEV', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Proteger la rama main en GitHub',
 'Hoy main no tiene reglas: se puede empujar directo y borrar. Crear un ruleset que pida PR y el check integration, y activar borrar ramas al mergear.',
 '- Ruleset activo en main.
- Ramas mergeadas se borran solas.',
 NULL, 'task', 'INFRA', 'OPEN', 'MEDIUM', 1, 'BACKLOG', 'DEV', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Primera revisión semanal del tablero',
 '20 minutos por semana: mirar En revisión y Listo para empezar, mover lo trabado, elegir lo de la semana. Ver docs/equipo/README.md.',
 '- Fecha fija acordada.
- Cada uno con al menos una tarea en Listo para empezar.',
 NULL, 'decision', 'GENERAL', 'OPEN', 'MEDIUM', 1, 'READY', 'PRODUCT', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
)
WHERE EXISTS (SELECT 1 FROM "User");

-- Pasa a DONE (publico: Completado) las solicitudes de /feedback resueltas
-- por #204 y #206 (deployados el 13/12 y el 16/12). Cada UPDATE busca la
-- fila por titulo, tipo y texto, asi una base distinta no toca otra cosa, y
-- deja el cambio en el historial de la tarea. Solo actua si hay usuarios
-- (produccion); una base nueva no tiene estas filas.

-- Historial primero: despues del UPDATE la fila ya no esta abierta.
INSERT INTO "FeatureRequestActivity" ("action", "fromValue", "toValue", "featureRequestId", "createdAt")
SELECT 'stage', "stage", 'DONE', "id", CURRENT_TIMESTAMP
FROM "FeatureRequest"
WHERE "official" = 0
  AND "stage" NOT IN ('DONE', 'DISCARDED')
  AND EXISTS (SELECT 1 FROM "User")
  AND (
    ("type" = 'feature' AND "title" = 'Serie cancelada' AND "description" LIKE '%Serie cancelada%')
    OR ("type" = 'bug' AND "title" = 'Capítulos vistos' AND "description" LIKE '%Step by step%')
    OR ("type" = 'bug' AND "title" = 'Ver series' AND "description" LIKE '%miniatura del video%')
    OR ("type" = 'bug' AND "title" = 'Error en la app (1488753666)' AND "description" LIKE '%React error #441%')
  );

UPDATE "FeatureRequest"
SET "stage" = 'DONE', "status" = 'COMPLETED', "updatedAt" = CURRENT_TIMESTAMP
WHERE "official" = 0
  AND "stage" NOT IN ('DONE', 'DISCARDED')
  AND EXISTS (SELECT 1 FROM "User")
  AND (
    ("type" = 'feature' AND "title" = 'Serie cancelada' AND "description" LIKE '%Serie cancelada%')
    OR ("type" = 'bug' AND "title" = 'Capítulos vistos' AND "description" LIKE '%Step by step%')
    OR ("type" = 'bug' AND "title" = 'Ver series' AND "description" LIKE '%miniatura del video%')
    OR ("type" = 'bug' AND "title" = 'Error en la app (1488753666)' AND "description" LIKE '%React error #441%')
  );

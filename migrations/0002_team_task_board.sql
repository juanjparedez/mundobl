-- Tablero interno de tareas del equipo (/admin/feedback).
--
-- Escrita a mano con ALTER TABLE ADD COLUMN en vez del "RedefineTables" que
-- genera Prisma: en D1 `PRAGMA foreign_keys=OFF` no tiene efecto, y el
-- DROP TABLE "FeatureRequest" del rebuild dispararia los ON DELETE CASCADE
-- (votos, imagenes y comentarios de todas las solicitudes).

ALTER TABLE "FeatureRequest" ADD COLUMN "stage" TEXT NOT NULL DEFAULT 'BACKLOG';
ALTER TABLE "FeatureRequest" ADD COLUMN "discipline" TEXT;
ALTER TABLE "FeatureRequest" ADD COLUMN "acceptanceCriteria" TEXT;
ALTER TABLE "FeatureRequest" ADD COLUMN "aiContext" TEXT;
ALTER TABLE "FeatureRequest" ADD COLUMN "githubUrl" TEXT;
CREATE INDEX "FeatureRequest_stage_idx" ON "FeatureRequest"("stage");

-- La columna arranca alineada con el status publico que ya tenia cada caso.
UPDATE "FeatureRequest" SET "stage" = CASE "status"
  WHEN 'IN_PROGRESS' THEN 'IN_PROGRESS'
  WHEN 'COMPLETED' THEN 'DONE'
  WHEN 'REJECTED' THEN 'DISCARDED'
  ELSE 'BACKLOG'
END;

ALTER TABLE "FeatureRequestComment" ADD COLUMN "internal" BOOLEAN NOT NULL DEFAULT false;

CREATE TABLE "FeatureRequestActivity" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "action" TEXT NOT NULL,
    "fromValue" TEXT,
    "toValue" TEXT,
    "userId" TEXT,
    "featureRequestId" INTEGER NOT NULL,
    CONSTRAINT "FeatureRequestActivity_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "FeatureRequestActivity_featureRequestId_fkey" FOREIGN KEY ("featureRequestId") REFERENCES "FeatureRequest" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "FeatureRequestActivity_featureRequestId_createdAt_idx" ON "FeatureRequestActivity"("featureRequestId", "createdAt");

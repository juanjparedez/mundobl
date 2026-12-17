-- Epicas del tablero del equipo: una tarea puede tener subtareas.
-- ADD COLUMN a mano, como 0002: el rebuild de Prisma haria DROP TABLE y en
-- D1 eso dispara los ON DELETE CASCADE de votos, imagenes y comentarios.

ALTER TABLE "FeatureRequest" ADD COLUMN "parentId" INTEGER REFERENCES "FeatureRequest" ("id") ON DELETE SET NULL ON UPDATE CASCADE;
CREATE INDEX "FeatureRequest_parentId_idx" ON "FeatureRequest"("parentId");

-- Enlaces editoriales "ver tambien" entre terminos del glosario. Tabla
-- nueva: no recrea ninguna tabla existente.

-- CreateTable
CREATE TABLE "GlossaryTermRelation" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "fromTermId" INTEGER NOT NULL,
    "toTermId" INTEGER NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "GlossaryTermRelation_fromTermId_fkey" FOREIGN KEY ("fromTermId") REFERENCES "GlossaryTerm" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "GlossaryTermRelation_toTermId_fkey" FOREIGN KEY ("toTermId") REFERENCES "GlossaryTerm" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "GlossaryTermRelation_toTermId_idx" ON "GlossaryTermRelation"("toTermId");

-- CreateIndex
CREATE UNIQUE INDEX "GlossaryTermRelation_fromTermId_toTermId_key" ON "GlossaryTermRelation"("fromTermId", "toTermId");

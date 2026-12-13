-- Guia de /plataformas en la base, editable desde /admin/plataformas.

-- CreateTable
CREATE TABLE "StreamingPlatform" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "descriptionKey" TEXT,
    "description" TEXT,
    "sourceUrl" TEXT NOT NULL,
    "reviewedOn" TEXT NOT NULL,
    "countryCode" TEXT,
    "pricingStatus" TEXT NOT NULL DEFAULT 'consult',
    "plans" TEXT NOT NULL DEFAULT '[]',
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "StreamingPlatform_slug_key" ON "StreamingPlatform"("slug");

-- Datos que vivian en src/data/streaming-platforms.ts (revisados el 2026-12-12).
-- Solo en bases con usuarios (produccion), como 0003: una base nueva que se
-- migra para restaurar un volcado queda vacia y el volcado trae las filas.
INSERT INTO "StreamingPlatform" ("slug", "name", "descriptionKey", "sourceUrl", "reviewedOn", "countryCode", "pricingStatus", "plans", "sortOrder", "updatedAt")
SELECT * FROM (VALUES
  ('gagaoolala', 'GagaOOLala', 'gaga', 'https://www.gagaoolala.com/en/plans', '2026-12-12', NULL, 'observed', '[{"name":"VIP","amount":4.99,"currency":"USD","months":1},{"name":"VIP","amount":13.99,"currency":"USD","months":3},{"name":"VIP","amount":23.99,"currency":"USD","months":6},{"name":"VIP","amount":43.99,"currency":"USD","months":12}]', 10, CURRENT_TIMESTAMP),
  ('viki', 'Rakuten Viki', 'viki', 'https://www.viki.com/pass', '2026-12-12', NULL, 'observed', '[{"name":"Standard","amount":4.99,"currency":"USD","months":1},{"name":"Standard","amount":49.99,"currency":"USD","months":12},{"name":"Plus","amount":9.99,"currency":"USD","months":1},{"name":"Plus","amount":99.99,"currency":"USD","months":12}]', 20, CURRENT_TIMESTAMP),
  ('iqiyi', 'iQIYI', 'iqiyi', 'https://www.iq.com/', '2026-12-12', NULL, 'consult', '[]', 30, CURRENT_TIMESTAMP),
  ('wetv', 'WeTV', 'wetv', 'https://wetv.vip/', '2026-12-12', NULL, 'consult', '[]', 40, CURRENT_TIMESTAMP),
  ('youtube-official', 'YouTube', 'youtube', 'https://support.google.com/youtube/answer/6304294', '2026-10-12', NULL, 'consult', '[]', 50, CURRENT_TIMESTAMP),
  ('heavenly', 'Heavenly', 'heavenly', 'https://heavenly.tv/', '2026-12-12', NULL, 'consult', '[]', 60, CURRENT_TIMESTAMP),
  ('netflix', 'Netflix', 'netflix', 'https://help.netflix.com/es/node/24926', '2026-12-12', 'AR', 'observed', '[{"name":"Básico","amount":8999,"currency":"ARS","months":1},{"name":"Estándar","amount":14999,"currency":"ARS","months":1},{"name":"Premium","amount":19999,"currency":"ARS","months":1}]', 70, CURRENT_TIMESTAMP),
  ('bilibili', 'Bilibili TV', 'bilibili', 'https://www.bilibili.tv/', '2026-10-12', NULL, 'consult', '[]', 80, CURRENT_TIMESTAMP),
  ('crunchyroll', 'Crunchyroll', 'crunchyroll', 'https://www.crunchyroll.com/es/premium', '2026-12-12', 'AR', 'observed', '[{"name":"Fan","amount":5199,"currency":"ARS","months":1},{"name":"Fan","amount":37399,"currency":"ARS","months":12},{"name":"Mega Fan","amount":6099,"currency":"ARS","months":1},{"name":"Mega Fan","amount":43899,"currency":"ARS","months":12}]', 90, CURRENT_TIMESTAMP)
)
WHERE EXISTS (SELECT 1 FROM "User");

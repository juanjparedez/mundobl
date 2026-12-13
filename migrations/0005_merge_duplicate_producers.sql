-- Une productoras duplicadas (misma empresa escrita distinto). Revisado
-- contra produccion el 2026-12-13. Cada bloque mueve los vinculos al id que
-- queda y borra el duplicado. Solo actua si el nombre sigue siendo el
-- esperado, asi una base distinta no pierde una productora por id.

-- Kongthup's Channel -> Kongthup Production
UPDATE Series SET productionCompanyId = 66 WHERE productionCompanyId = 35 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 35 AND name = 'Kongthup''s Channel') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 66 AND name = 'Kongthup Production');
INSERT OR IGNORE INTO SeriesProductionCompany (seriesId, productionCompanyId, createdAt) SELECT seriesId, 66, createdAt FROM SeriesProductionCompany WHERE productionCompanyId = 35 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 35 AND name = 'Kongthup''s Channel') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 66 AND name = 'Kongthup Production');
UPDATE PersonEnrichment SET entityId = 66 WHERE entityType = 'PRODUCTION_COMPANY' AND entityId = 35 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 35 AND name = 'Kongthup''s Channel') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 66 AND name = 'Kongthup Production');
DELETE FROM ProductionCompany WHERE id = 35 AND name = 'Kongthup''s Channel' AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 66 AND name = 'Kongthup Production');

-- Kongthups Production -> Kongthup Production
UPDATE Series SET productionCompanyId = 66 WHERE productionCompanyId = 99 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 99 AND name = 'Kongthups Production') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 66 AND name = 'Kongthup Production');
INSERT OR IGNORE INTO SeriesProductionCompany (seriesId, productionCompanyId, createdAt) SELECT seriesId, 66, createdAt FROM SeriesProductionCompany WHERE productionCompanyId = 99 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 99 AND name = 'Kongthups Production') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 66 AND name = 'Kongthup Production');
UPDATE PersonEnrichment SET entityId = 66 WHERE entityType = 'PRODUCTION_COMPANY' AND entityId = 99 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 99 AND name = 'Kongthups Production') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 66 AND name = 'Kongthup Production');
DELETE FROM ProductionCompany WHERE id = 99 AND name = 'Kongthups Production' AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 66 AND name = 'Kongthup Production');

-- M Flow Entertainment -> MFlow Entertainment
UPDATE Series SET productionCompanyId = 86 WHERE productionCompanyId = 13 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 13 AND name = 'M Flow Entertainment') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 86 AND name = 'MFlow Entertainment');
INSERT OR IGNORE INTO SeriesProductionCompany (seriesId, productionCompanyId, createdAt) SELECT seriesId, 86, createdAt FROM SeriesProductionCompany WHERE productionCompanyId = 13 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 13 AND name = 'M Flow Entertainment') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 86 AND name = 'MFlow Entertainment');
UPDATE PersonEnrichment SET entityId = 86 WHERE entityType = 'PRODUCTION_COMPANY' AND entityId = 13 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 13 AND name = 'M Flow Entertainment') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 86 AND name = 'MFlow Entertainment');
DELETE FROM ProductionCompany WHERE id = 13 AND name = 'M Flow Entertainment' AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 86 AND name = 'MFlow Entertainment');

-- 02 PRODUCTION -> O2 PRODUCTION
UPDATE Series SET productionCompanyId = 10 WHERE productionCompanyId = 101 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 101 AND name = '02 PRODUCTION') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 10 AND name = 'O2 PRODUCTION');
INSERT OR IGNORE INTO SeriesProductionCompany (seriesId, productionCompanyId, createdAt) SELECT seriesId, 10, createdAt FROM SeriesProductionCompany WHERE productionCompanyId = 101 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 101 AND name = '02 PRODUCTION') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 10 AND name = 'O2 PRODUCTION');
UPDATE PersonEnrichment SET entityId = 10 WHERE entityType = 'PRODUCTION_COMPANY' AND entityId = 101 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 101 AND name = '02 PRODUCTION') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 10 AND name = 'O2 PRODUCTION');
DELETE FROM ProductionCompany WHERE id = 101 AND name = '02 PRODUCTION' AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 10 AND name = 'O2 PRODUCTION');

-- Nooto Pictures -> nooto.
UPDATE Series SET productionCompanyId = 102 WHERE productionCompanyId = 150 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 150 AND name = 'Nooto Pictures') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 102 AND name = 'nooto.');
INSERT OR IGNORE INTO SeriesProductionCompany (seriesId, productionCompanyId, createdAt) SELECT seriesId, 102, createdAt FROM SeriesProductionCompany WHERE productionCompanyId = 150 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 150 AND name = 'Nooto Pictures') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 102 AND name = 'nooto.');
UPDATE PersonEnrichment SET entityId = 102 WHERE entityType = 'PRODUCTION_COMPANY' AND entityId = 150 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 150 AND name = 'Nooto Pictures') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 102 AND name = 'nooto.');
DELETE FROM ProductionCompany WHERE id = 150 AND name = 'Nooto Pictures' AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 102 AND name = 'nooto.');

-- nooto. Pictures -> nooto.
UPDATE Series SET productionCompanyId = 102 WHERE productionCompanyId = 151 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 151 AND name = 'nooto. Pictures') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 102 AND name = 'nooto.');
INSERT OR IGNORE INTO SeriesProductionCompany (seriesId, productionCompanyId, createdAt) SELECT seriesId, 102, createdAt FROM SeriesProductionCompany WHERE productionCompanyId = 151 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 151 AND name = 'nooto. Pictures') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 102 AND name = 'nooto.');
UPDATE PersonEnrichment SET entityId = 102 WHERE entityType = 'PRODUCTION_COMPANY' AND entityId = 151 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 151 AND name = 'nooto. Pictures') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 102 AND name = 'nooto.');
DELETE FROM ProductionCompany WHERE id = 151 AND name = 'nooto. Pictures' AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 102 AND name = 'nooto.');

-- Star Cast Entertainment -> Star Cast
UPDATE Series SET productionCompanyId = 27 WHERE productionCompanyId = 143 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 143 AND name = 'Star Cast Entertainment') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 27 AND name = 'Star Cast');
INSERT OR IGNORE INTO SeriesProductionCompany (seriesId, productionCompanyId, createdAt) SELECT seriesId, 27, createdAt FROM SeriesProductionCompany WHERE productionCompanyId = 143 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 143 AND name = 'Star Cast Entertainment') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 27 AND name = 'Star Cast');
UPDATE PersonEnrichment SET entityId = 27 WHERE entityType = 'PRODUCTION_COMPANY' AND entityId = 143 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 143 AND name = 'Star Cast Entertainment') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 27 AND name = 'Star Cast');
DELETE FROM ProductionCompany WHERE id = 143 AND name = 'Star Cast Entertainment' AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 27 AND name = 'Star Cast');

-- Estudio MOI -> MOI Studio
UPDATE Series SET productionCompanyId = 128 WHERE productionCompanyId = 53 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 53 AND name = 'Estudio MOI') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 128 AND name = 'MOI Studio');
INSERT OR IGNORE INTO SeriesProductionCompany (seriesId, productionCompanyId, createdAt) SELECT seriesId, 128, createdAt FROM SeriesProductionCompany WHERE productionCompanyId = 53 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 53 AND name = 'Estudio MOI') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 128 AND name = 'MOI Studio');
UPDATE PersonEnrichment SET entityId = 128 WHERE entityType = 'PRODUCTION_COMPANY' AND entityId = 53 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 53 AND name = 'Estudio MOI') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 128 AND name = 'MOI Studio');
DELETE FROM ProductionCompany WHERE id = 53 AND name = 'Estudio MOI' AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 128 AND name = 'MOI Studio');

-- Estudio Oak -> STUDIO OAK 스튜디오 오크
UPDATE Series SET productionCompanyId = 156 WHERE productionCompanyId = 180 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 180 AND name = 'Estudio Oak') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 156 AND name = 'STUDIO OAK 스튜디오 오크');
INSERT OR IGNORE INTO SeriesProductionCompany (seriesId, productionCompanyId, createdAt) SELECT seriesId, 156, createdAt FROM SeriesProductionCompany WHERE productionCompanyId = 180 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 180 AND name = 'Estudio Oak') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 156 AND name = 'STUDIO OAK 스튜디오 오크');
UPDATE PersonEnrichment SET entityId = 156 WHERE entityType = 'PRODUCTION_COMPANY' AND entityId = 180 AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 180 AND name = 'Estudio Oak') AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 156 AND name = 'STUDIO OAK 스튜디오 오크');
DELETE FROM ProductionCompany WHERE id = 180 AND name = 'Estudio Oak' AND EXISTS (SELECT 1 FROM ProductionCompany WHERE id = 156 AND name = 'STUDIO OAK 스튜디오 오크');

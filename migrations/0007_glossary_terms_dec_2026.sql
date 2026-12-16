-- Glosario: 15 terminos nuevos y enlaces "ver tambien" (diciembre 2026).
-- Cada definicion se contrasto con la fuente que queda en sourceName/sourceUrl.
--
-- Los terminos solo se insertan si la base ya tiene usuarios (produccion) y
-- si el slug no existe, igual que 0003: una base nueva queda vacia y no
-- choca con un volcado restaurado. Los enlaces se crean solo entre slugs
-- que existen, asi que en una base vacia no hacen nada.

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'bl-boys-love', 'BL (Boys’ Love)', NULL, 'es', 'general', 'genreConcepts', 'Historias románticas entre hombres', 'Término nacido en Japón: la revista Image lo usó en 1991 y se popularizó en 1994 con la revista Puff. Hoy nombra al género en toda Asia: en Tailandia se lo conoce como Series Y y en China la literatura BL se llama danmei. Love Sick (2014-2015) fue la primera serie tailandesa con dos protagonistas gays y abrió la ola del BL televisivo.', NULL, 'Love Sick, 2gether, The Untamed', 'Wikipedia (en): Boys’ love', 'https://en.wikipedia.org/wiki/Boys%27_love', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'bl-boys-love');

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'gong-shou', '攻 · 受', 'Gong · Shou', 'es', 'china', 'genreConcepts', 'Rol "activo" · rol "receptivo" en una pareja del danmei chino', 'Equivalen al seme y uke japoneses: 攻 (gong) significa "atacar" y 受 (shou), "recibir". Algunas novelas usan hugong ("se atacan los dos") para no fijar roles. Igual que seme · uke, es una convención del género, no una descripción del carácter de los personajes.', NULL, NULL, 'Wikipedia (en): Danmei', 'https://en.wikipedia.org/wiki/Danmei', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'gong-shou');

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'danmei', '耽美', 'Danmei', 'es', 'china', 'genreConcepts', 'Literatura china de romance entre hombres', 'Literalmente "adicto a la belleza". Es la lectura china de 耽美 (tanbi), palabra que en Japón se usaba para la prosa BL. Muchas series chinas nacen de novelas danmei, como The Untamed (2019, basada en Mo Dao Zu Shi) o Word of Honor (2021). Por la censura, las adaptaciones suelen convertir el romance en una amistad muy intensa.', 'Si una adaptación china muestra solo amistad, no conviene asumir que la historia original es así: la censura obliga a suavizar el romance de la novela.', 'The Untamed, Word of Honor, Guardian', 'Wikipedia (en): Danmei', 'https://en.wikipedia.org/wiki/Danmei', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'danmei');

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'ruk-rap', 'รุก · รับ', 'Ruk · Rap', 'es', 'thailand', 'genreConcepts', 'Rol "activo" · rol "receptivo", en tailandés', 'รุก (ruk) significa "avanzar, atacar" y รับ (rap, también escrito "rub"), "recibir". La comunidad LGBTQ+ tailandesa los usa para hablar de sí misma, y el fandom Y los aplica a las parejas de ficción junto a เมะ · เคะ (me · khe), las abreviaturas tailandesas de seme · uke.', NULL, NULL, 'Bangkok Biz News: "เมะ-เคะ" y "รุก-รับ"', 'https://www.bangkokbiznews.com/lifestyle/1237267', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'ruk-rap');

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'khu-jin', 'คู่จิ้น', 'Khu jin', 'es', 'thailand', 'fandom', 'Pareja de actores que el fandom shippea', 'De คู่ (khu, "pareja") y จิ้น (jin), del inglés "imagine": una pareja "imaginada". Nombra al dúo de actores que protagoniza una serie Y y sigue junto en eventos, entrevistas y fan meetings. El fanservice entre ellos alimenta la idea de que también son pareja fuera de cámara.', 'Que dos actores sean khu jin no significa que estén juntos en la vida real: es parte de cómo se promociona a la pareja.', NULL, 'Thailand Foundation: Thai Boys-Love Phenomenon', 'https://thailandfoundation.or.th/thai-boys-love-phenomenon-when-entertainment-breeds-community-the-y-chronicle-part-iii/', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'khu-jin');

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'fujoshi-fudanshi', '腐女子 · 腐男子', 'Fujoshi · Fudanshi', 'es', 'japan', 'fandom', 'Fan del BL (mujer · hombre)', 'Juego de palabras con 婦女子 (fujoshi, "mujer"): se cambia 婦 ("mujer") por 腐 ("podrido") y queda "chica podrida". Surgió en el foro 2channel a principios de los 2000, en tono de autocrítica. Fudanshi ("chico podrido") es la versión masculina. En Tailandia a las fans del BL se les dice สาววาย (sao Y, "chicas Y").', 'Nació como autocrítica: entre fans se usa con humor sobre uno mismo, pero aplicado a otra persona puede sonar despectivo.', NULL, 'Wikipedia (en): Fujoshi', 'https://en.wikipedia.org/wiki/Fujoshi', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'fujoshi-fudanshi');

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'kabedon', '壁ドン', 'Kabedon', 'es', 'japan', 'relationships', 'Acorralar a alguien contra la pared apoyando la mano en ella', '壁 (kabe) es "pared" y ドン (don), el ruido del golpe. Primero fue golpear la pared para quejarse de un vecino ruidoso; el sentido romántico se popularizó con el manga L DK y su película de 2014. Es una escena clásica de declaración o tensión en manga, anime y dramas románticos, BL incluido.', NULL, NULL, 'Wikipedia (en): Kabedon', 'https://en.wikipedia.org/wiki/Kabedon', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'kabedon');

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'bromance', 'Bromance', NULL, 'es', 'general', 'relationships', 'Amistad muy cercana y afectiva entre hombres, sin romance', 'De "bro" (hermano) y "romance". Lo acuñó Dave Carnie en los años 90, en la revista de skate Big Brother, y se difundió hacia 2005. En las adaptaciones censuradas, como las del danmei chino, el romance de la novela suele quedar en pantalla como bromance.', 'No es sinónimo de BL: en un bromance la relación es de amistad; en el BL es romántica.', NULL, 'Wikipedia (en): Bromance', 'https://en.wikipedia.org/wiki/Bromance', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'bromance');

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'notp', 'NOTP', NULL, 'es', 'general', 'fandom', 'Pareja que alguien del fandom no quiere ver junta', 'Lo contrario de OTP, de "no" + "OTP". Es un ship que una persona rechaza con fuerza, por la trama, la química o lo que representa.', NULL, NULL, 'Fanlore: NOTP', 'https://fanlore.org/wiki/NOTP', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'notp');

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'crack-ship', 'Crack ship', NULL, 'es', 'general', 'fandom', 'Pareja absurda o casi imposible de que se vuelva canon', 'Un ship entre personajes que apenas comparten escenas o que nunca podrían terminar juntos. Se arma por humor o curiosidad, sabiendo que es improbable.', NULL, NULL, 'Fanlore: Crack ship', 'https://fanlore.org/wiki/Crackship', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'crack-ship');

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'angst', 'Angst', NULL, 'es', 'general', 'fandom', 'Contenido pensado para angustiar', 'Palabra alemana ("angustia") adoptada por el fandom en inglés. Marca historias de tono dramático en las que los personajes sufren, emocional o físicamente: separaciones, malentendidos, pérdidas. Lo opuesto al fluff.', NULL, NULL, 'Fanlore: Angst', 'https://fanlore.org/wiki/Angst', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'angst');

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'fluff', 'Fluff', NULL, 'es', 'general', 'fandom', 'Contenido tierno, liviano y sin conflicto grave', 'En inglés, "pelusa". Nombra escenas o historias que solo buscan hacer sentir bien: citas, mimos, la vida cotidiana de la pareja. Lo opuesto al angst.', NULL, NULL, 'Fanlore: Fluff', 'https://fanlore.org/wiki/Fluff', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'fluff');

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'he-be', 'HE · BE', 'Happy ending · Bad ending', 'es', 'general', 'fandom', 'Final feliz · final triste', 'Abreviaturas del fandom de dramas, sobre todo del chino, para decir cómo termina la pareja: HE si terminan juntos y bien, BE si se separan o la historia termina en tragedia. En fanfiction en inglés también se ve HEA (happily ever after).', NULL, NULL, 'The World of Chinese: How Chinese shippers chew on on-screen couples', 'https://www.theworldofchinese.com/2021/09/how-chinese-shippers-chew-on-on-screen-couples', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'he-be');

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'yuri', '百合', 'Yuri', 'es', 'japan', 'genreConcepts', 'Término japonés para historias románticas entre mujeres', 'Significa "lirio". En 1976 el editor de la revista gay Barazoku llamó yurizoku ("tribu del lirio") a sus lectoras, y de ahí el término pasó a nombrar el romance entre mujeres. En los 2000 las editoriales japonesas sumaron "girls’ love" (GL) como espejo de BL; hoy ambos se usan casi como sinónimos.', NULL, NULL, 'Wikipedia (en): Yuri (genre)', 'https://en.wikipedia.org/wiki/Yuri_(genre)', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'yuri');

INSERT INTO "GlossaryTerm" ("slug", "term", "transliteration", "locale", "country", "category", "meaning", "context", "commonMistake", "examples", "sourceName", "sourceUrl", "status", "publishedAt", "createdAt", "updatedAt")
SELECT 'lakorn', 'ละคร', 'Lakorn', 'es', 'thailand', 'genreConcepts', 'Drama de televisión tailandés', 'Nombra a las telenovelas tailandesas en general (ละครโทรทัศน์, lakhon thorathat, "drama televisivo"): historias cerradas que se emiten en horario central. Un BL tailandés puede ser un lakorn, pero no todo lakorn es BL; para el género el fandom usa Series Y.', NULL, NULL, 'Wikipedia (en): Thai television soap opera', 'https://en.wikipedia.org/wiki/Thai_television_soap_opera', 'PUBLISHED', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
WHERE EXISTS (SELECT 1 FROM "User") AND NOT EXISTS (SELECT 1 FROM "GlossaryTerm" WHERE "slug" = 'lakorn');

-- Enlaces en ambos sentidos; sortOrder = orden en que aparecen en la ficha.
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'seme-uke' AND t."slug" = 'gong-shou';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'gong-shou' AND t."slug" = 'seme-uke';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'seme-uke' AND t."slug" = 'ruk-rap';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'ruk-rap' AND t."slug" = 'seme-uke';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'gong-shou' AND t."slug" = 'ruk-rap';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'ruk-rap' AND t."slug" = 'gong-shou';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 2 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'gong-shou' AND t."slug" = 'danmei';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'danmei' AND t."slug" = 'gong-shou';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'danmei' AND t."slug" = 'bl-boys-love';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'bl-boys-love' AND t."slug" = 'danmei';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 2 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'danmei' AND t."slug" = 'bromance';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'bromance' AND t."slug" = 'danmei';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'bl-boys-love' AND t."slug" = 'yaoi';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'yaoi' AND t."slug" = 'bl-boys-love';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 2 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'bl-boys-love' AND t."slug" = 'series-y';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'series-y' AND t."slug" = 'bl-boys-love';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 3 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'bl-boys-love' AND t."slug" = 'gl-girls-love';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'gl-girls-love' AND t."slug" = 'bl-boys-love';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'gl-girls-love' AND t."slug" = 'yuri';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'yuri' AND t."slug" = 'gl-girls-love';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'yuri' AND t."slug" = 'yaoi';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'yaoi' AND t."slug" = 'yuri';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'series-y' AND t."slug" = 'lakorn';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'lakorn' AND t."slug" = 'series-y';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 2 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'series-y' AND t."slug" = 'khu-jin';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'khu-jin' AND t."slug" = 'series-y';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'khu-jin' AND t."slug" = 'ship-shippear';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'ship-shippear' AND t."slug" = 'khu-jin';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 2 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'khu-jin' AND t."slug" = 'fanservice';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'fanservice' AND t."slug" = 'khu-jin';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'fujoshi-fudanshi' AND t."slug" = 'yaoi';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 2 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'yaoi' AND t."slug" = 'fujoshi-fudanshi';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'fujoshi-fudanshi' AND t."slug" = 'ship-shippear';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'ship-shippear' AND t."slug" = 'fujoshi-fudanshi';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 2 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'fujoshi-fudanshi' AND t."slug" = 'bl-boys-love';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 4 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'bl-boys-love' AND t."slug" = 'fujoshi-fudanshi';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'otp' AND t."slug" = 'notp';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'notp' AND t."slug" = 'otp';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 2 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'ship-shippear' AND t."slug" = 'otp';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'otp' AND t."slug" = 'ship-shippear';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 3 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'ship-shippear' AND t."slug" = 'notp';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'notp' AND t."slug" = 'ship-shippear';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 4 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'ship-shippear' AND t."slug" = 'crack-ship';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'crack-ship' AND t."slug" = 'ship-shippear';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 2 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'notp' AND t."slug" = 'crack-ship';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'crack-ship' AND t."slug" = 'notp';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'angst' AND t."slug" = 'fluff';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'fluff' AND t."slug" = 'angst';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'angst' AND t."slug" = 'he-be';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'he-be' AND t."slug" = 'angst';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'fluff' AND t."slug" = 'he-be';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'he-be' AND t."slug" = 'fluff';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 2 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'fluff' AND t."slug" = 'skinship';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'skinship' AND t."slug" = 'fluff';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 2 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'angst' AND t."slug" = 'slow-burn';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'slow-burn' AND t."slug" = 'angst';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 0 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'kabedon' AND t."slug" = 'skinship';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'skinship' AND t."slug" = 'kabedon';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'kabedon' AND t."slug" = 'slow-burn';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'slow-burn' AND t."slug" = 'kabedon';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 1 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'bromance' AND t."slug" = 'skinship';
INSERT OR IGNORE INTO "GlossaryTermRelation" ("fromTermId", "toTermId", "sortOrder")
SELECT f."id", t."id", 2 FROM "GlossaryTerm" f, "GlossaryTerm" t WHERE f."slug" = 'skinship' AND t."slug" = 'bromance';

-- Interruptores propios para el aviso de dia de estreno ("Hoy sale capitulo
-- de X", semanal) y para los logros. Hasta aca el dia de estreno se apagaba
-- con "Nuevas temporadas" y los logros no se podian apagar.
--
-- ADD COLUMN a mano, como 0002/0008: el rebuild de Prisma haria DROP TABLE.

ALTER TABLE "NotificationPrefs" ADD COLUMN "notifyAirDay" BOOLEAN NOT NULL DEFAULT true;
ALTER TABLE "NotificationPrefs" ADD COLUMN "notifyAchievements" BOOLEAN NOT NULL DEFAULT true;

-- Quien ya habia apagado "Nuevas temporadas" tampoco recibia el dia de
-- estreno: se respeta esa eleccion.
UPDATE "NotificationPrefs" SET "notifyAirDay" = "notifySeasonAdded";

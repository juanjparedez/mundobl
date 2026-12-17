-- Rondas de la trivia del Glosario Cultural por usuario (jugadas y
-- perfectas), para los logros de "Aprender".
--
-- Escrita a mano con ALTER TABLE ADD COLUMN: el "RedefineTables" de Prisma
-- haria DROP TABLE "User" y dispararia los ON DELETE CASCADE de todas las
-- tablas hijas (ver 0002_team_task_board.sql).

ALTER TABLE "User" ADD COLUMN "glossaryQuizRounds" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "User" ADD COLUMN "glossaryQuizPerfectRounds" INTEGER NOT NULL DEFAULT 0;

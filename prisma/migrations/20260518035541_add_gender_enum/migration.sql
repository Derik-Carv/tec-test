/*
  Warnings:

  - You are about to drop the column `helthProblemsId` on the `Clients` table. All the data in the column will be lost.
  - Added the required column `helthProblems` to the `Clients` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Clients" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "dataOfBirth" DATETIME NOT NULL,
    "gender" TEXT NOT NULL,
    "helthProblems" TEXT NOT NULL,
    "degree" TEXT NOT NULL,
    "createAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Clients" ("createAt", "dataOfBirth", "degree", "gender", "id", "name", "updateAt") SELECT "createAt", "dataOfBirth", "degree", "gender", "id", "name", "updateAt" FROM "Clients";
DROP TABLE "Clients";
ALTER TABLE "new_Clients" RENAME TO "Clients";
CREATE UNIQUE INDEX "Clients_id_key" ON "Clients"("id");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

/*
  Warnings:

  - You are about to drop the column `helthProblems` on the `Clients` table. All the data in the column will be lost.
  - Added the required column `lastDiagnosisId` to the `Clients` table without a default value. This is not possible if the table is not empty.

*/
-- CreateTable
CREATE TABLE "Diagnosis" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "clientId" TEXT NOT NULL,
    "helthProblems" TEXT NOT NULL,
    "createAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Diagnosis_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Clients" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Clients" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "dataOfBirth" TEXT NOT NULL,
    "gender" TEXT NOT NULL,
    "degree" TEXT NOT NULL,
    "lastDiagnosisId" TEXT NOT NULL,
    "createAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Clients_lastDiagnosisId_fkey" FOREIGN KEY ("lastDiagnosisId") REFERENCES "Diagnosis" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Clients" ("createAt", "dataOfBirth", "degree", "gender", "id", "name", "updateAt") SELECT "createAt", "dataOfBirth", "degree", "gender", "id", "name", "updateAt" FROM "Clients";
DROP TABLE "Clients";
ALTER TABLE "new_Clients" RENAME TO "Clients";
CREATE UNIQUE INDEX "Clients_id_key" ON "Clients"("id");
CREATE UNIQUE INDEX "Clients_lastDiagnosisId_key" ON "Clients"("lastDiagnosisId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "Diagnosis_id_key" ON "Diagnosis"("id");

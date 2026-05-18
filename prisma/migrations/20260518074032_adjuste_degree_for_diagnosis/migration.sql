/*
  Warnings:

  - You are about to drop the column `degree` on the `Clients` table. All the data in the column will be lost.
  - You are about to drop the column `helthProblems` on the `Diagnosis` table. All the data in the column will be lost.

*/
-- CreateTable
CREATE TABLE "DiagnosisIllness" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "diagnosisId" TEXT NOT NULL,
    "illness" TEXT NOT NULL,
    "degree" TEXT NOT NULL,
    CONSTRAINT "DiagnosisIllness_diagnosisId_fkey" FOREIGN KEY ("diagnosisId") REFERENCES "Diagnosis" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Clients" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "dataOfBirth" TEXT NOT NULL,
    "gender" TEXT NOT NULL,
    "lastDiagnosisId" TEXT,
    "createAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" DATETIME NOT NULL,
    CONSTRAINT "Clients_lastDiagnosisId_fkey" FOREIGN KEY ("lastDiagnosisId") REFERENCES "Diagnosis" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Clients" ("createAt", "dataOfBirth", "gender", "id", "lastDiagnosisId", "name", "updateAt") SELECT "createAt", "dataOfBirth", "gender", "id", "lastDiagnosisId", "name", "updateAt" FROM "Clients";
DROP TABLE "Clients";
ALTER TABLE "new_Clients" RENAME TO "Clients";
CREATE UNIQUE INDEX "Clients_id_key" ON "Clients"("id");
CREATE UNIQUE INDEX "Clients_lastDiagnosisId_key" ON "Clients"("lastDiagnosisId");
CREATE TABLE "new_Diagnosis" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "clientId" TEXT NOT NULL,
    "createAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" DATETIME NOT NULL,
    CONSTRAINT "Diagnosis_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Clients" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Diagnosis" ("clientId", "createAt", "id", "updateAt") SELECT "clientId", "createAt", "id", "updateAt" FROM "Diagnosis";
DROP TABLE "Diagnosis";
ALTER TABLE "new_Diagnosis" RENAME TO "Diagnosis";
CREATE UNIQUE INDEX "Diagnosis_id_key" ON "Diagnosis"("id");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

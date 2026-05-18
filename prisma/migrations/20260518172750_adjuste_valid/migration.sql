/*
  Warnings:

  - You are about to drop the column `validMacro` on the `Diagnosis` table. All the data in the column will be lost.
  - You are about to drop the column `validMicro` on the `DiagnosisIllness` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Diagnosis" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "clientId" TEXT NOT NULL,
    "valid" BOOLEAN NOT NULL DEFAULT true,
    "createAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" DATETIME NOT NULL,
    CONSTRAINT "Diagnosis_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Clients" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Diagnosis" ("clientId", "createAt", "id", "updateAt") SELECT "clientId", "createAt", "id", "updateAt" FROM "Diagnosis";
DROP TABLE "Diagnosis";
ALTER TABLE "new_Diagnosis" RENAME TO "Diagnosis";
CREATE UNIQUE INDEX "Diagnosis_id_key" ON "Diagnosis"("id");
CREATE TABLE "new_DiagnosisIllness" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "diagnosisId" TEXT NOT NULL,
    "valid" BOOLEAN NOT NULL DEFAULT true,
    "illness" TEXT NOT NULL,
    "degree" TEXT NOT NULL,
    CONSTRAINT "DiagnosisIllness_diagnosisId_fkey" FOREIGN KEY ("diagnosisId") REFERENCES "Diagnosis" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_DiagnosisIllness" ("degree", "diagnosisId", "id", "illness") SELECT "degree", "diagnosisId", "id", "illness" FROM "DiagnosisIllness";
DROP TABLE "DiagnosisIllness";
ALTER TABLE "new_DiagnosisIllness" RENAME TO "DiagnosisIllness";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

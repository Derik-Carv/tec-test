-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Clients" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "dataOfBirth" TEXT NOT NULL,
    "gender" TEXT NOT NULL,
    "degree" TEXT NOT NULL,
    "lastDiagnosisId" TEXT,
    "createAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Clients_lastDiagnosisId_fkey" FOREIGN KEY ("lastDiagnosisId") REFERENCES "Diagnosis" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Clients" ("createAt", "dataOfBirth", "degree", "gender", "id", "lastDiagnosisId", "name", "updateAt") SELECT "createAt", "dataOfBirth", "degree", "gender", "id", "lastDiagnosisId", "name", "updateAt" FROM "Clients";
DROP TABLE "Clients";
ALTER TABLE "new_Clients" RENAME TO "Clients";
CREATE UNIQUE INDEX "Clients_id_key" ON "Clients"("id");
CREATE UNIQUE INDEX "Clients_lastDiagnosisId_key" ON "Clients"("lastDiagnosisId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

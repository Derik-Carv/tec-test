-- CreateTable
CREATE TABLE "InitialDatabase" (
    "init" TEXT NOT NULL,
    "initialize" BOOLEAN NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "InitialDatabase_init_key" ON "InitialDatabase"("init");

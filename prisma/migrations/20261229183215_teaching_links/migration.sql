-- CreateTable
CREATE TABLE "TeachingLink" (
    "id" TEXT NOT NULL,
    "previousId" TEXT NOT NULL,
    "nextId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TeachingLink_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TeachingLink_nextId_idx" ON "TeachingLink"("nextId");

-- CreateIndex
CREATE UNIQUE INDEX "TeachingLink_previousId_nextId_key" ON "TeachingLink"("previousId", "nextId");

-- AddForeignKey
ALTER TABLE "TeachingLink" ADD CONSTRAINT "TeachingLink_previousId_fkey" FOREIGN KEY ("previousId") REFERENCES "Teachings"("transactionGroupId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TeachingLink" ADD CONSTRAINT "TeachingLink_nextId_fkey" FOREIGN KEY ("nextId") REFERENCES "Teachings"("transactionGroupId") ON DELETE CASCADE ON UPDATE CASCADE;

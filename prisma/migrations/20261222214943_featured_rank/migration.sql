-- AlterTable
ALTER TABLE "Teachings" ADD COLUMN     "featuredRank" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "Teachings_featuredRank_key" ON "Teachings"("featuredRank");

-- Keep the current homepage teaching in the main slot
UPDATE "Teachings" SET "featuredRank" = 1 WHERE "slug" = 'what-is-the-word';

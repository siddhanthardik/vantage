-- CreateEnum
CREATE TYPE "ServicePillar" AS ENUM ('PROTECT', 'PERFORM', 'PRESERVE');

-- AlterTable
ALTER TABLE "Service" ADD COLUMN     "pillarCategory" "ServicePillar" NOT NULL DEFAULT 'PERFORM',
ADD COLUMN     "pillarOrder" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "thumbnailAlt" TEXT;

-- CreateIndex
CREATE INDEX "Service_status_pillarCategory_pillarOrder_idx" ON "Service"("status", "pillarCategory", "pillarOrder");

-- Initial 3P Pillar Assignments for existing published services (preserving IDs, slugs, and content)
UPDATE "Service" SET "pillarCategory" = 'PROTECT', "pillarOrder" = 1 WHERE "slug" = 'risk-management-insurance';
UPDATE "Service" SET "pillarCategory" = 'PERFORM', "pillarOrder" = 1 WHERE "slug" = 'investment-solutions';
UPDATE "Service" SET "pillarCategory" = 'PERFORM', "pillarOrder" = 2 WHERE "slug" = 'strategic-financing';
UPDATE "Service" SET "pillarCategory" = 'PERFORM', "pillarOrder" = 3 WHERE "slug" = 'tax-advisory';
UPDATE "Service" SET "pillarCategory" = 'PRESERVE', "pillarOrder" = 1 WHERE "slug" = 'retirement-planning';
UPDATE "Service" SET "pillarCategory" = 'PRESERVE', "pillarOrder" = 2 WHERE "slug" = 'ongoing-portfolio-reviews';

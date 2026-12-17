-- AlterTable
ALTER TABLE "BusinessSettings"
ADD COLUMN IF NOT EXISTS "heroSliderEnabled" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN IF NOT EXISTS "heroSliderAutoplay" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN IF NOT EXISTS "heroSliderDurationMs" INTEGER NOT NULL DEFAULT 6000;

-- CreateTable
CREATE TABLE IF NOT EXISTS "HeroSlide" (
    "id" TEXT NOT NULL,
    "eyebrow" TEXT,
    "headline" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "desktopImage" TEXT NOT NULL,
    "mobileImage" TEXT,
    "imageAlt" TEXT,
    "primaryCtaEnabled" BOOLEAN NOT NULL DEFAULT true,
    "primaryCtaLabel" TEXT,
    "primaryCtaUrl" TEXT,
    "primaryCtaStyle" TEXT NOT NULL DEFAULT 'primary',
    "primaryCtaNewTab" BOOLEAN NOT NULL DEFAULT false,
    "secondaryCtaEnabled" BOOLEAN NOT NULL DEFAULT false,
    "secondaryCtaLabel" TEXT,
    "secondaryCtaUrl" TEXT,
    "secondaryCtaStyle" TEXT NOT NULL DEFAULT 'secondary',
    "secondaryCtaNewTab" BOOLEAN NOT NULL DEFAULT false,
    "textAlignment" TEXT NOT NULL DEFAULT 'left',
    "textPosition" TEXT NOT NULL DEFAULT 'center',
    "overlayIntensity" TEXT NOT NULL DEFAULT 'medium',
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HeroSlide_pkey" PRIMARY KEY ("id")
);

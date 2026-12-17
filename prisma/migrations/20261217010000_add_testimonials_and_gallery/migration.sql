-- Additive migration: Add Testimonial, GalleryCategory, GalleryImage, and many-to-many join table

CREATE TABLE IF NOT EXISTS "Testimonial" (
    "id" TEXT NOT NULL,
    "clientName" TEXT NOT NULL,
    "designation" TEXT,
    "content" TEXT NOT NULL,
    "rating" INTEGER NOT NULL DEFAULT 5,
    "image" TEXT,
    "category" TEXT,
    "testimonialDate" TEXT,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Testimonial_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "Testimonial_isPublished_displayOrder_idx" ON "Testimonial"("isPublished", "displayOrder");

CREATE TABLE IF NOT EXISTS "GalleryCategory" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GalleryCategory_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "GalleryCategory_slug_key" ON "GalleryCategory"("slug");
CREATE INDEX IF NOT EXISTS "GalleryCategory_isActive_displayOrder_idx" ON "GalleryCategory"("isActive", "displayOrder");

CREATE TABLE IF NOT EXISTS "GalleryImage" (
    "id" TEXT NOT NULL,
    "title" TEXT,
    "description" TEXT,
    "altText" TEXT,
    "imageUrl" TEXT NOT NULL,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GalleryImage_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "GalleryImage_isPublished_displayOrder_idx" ON "GalleryImage"("isPublished", "displayOrder");

CREATE TABLE IF NOT EXISTS "_GalleryCategoryToGalleryImage" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_GalleryCategoryToGalleryImage_AB_pkey" PRIMARY KEY ("A","B")
);

CREATE INDEX IF NOT EXISTS "_GalleryCategoryToGalleryImage_B_index" ON "_GalleryCategoryToGalleryImage"("B");

ALTER TABLE "_GalleryCategoryToGalleryImage"
ADD CONSTRAINT "_GalleryCategoryToGalleryImage_A_fkey"
FOREIGN KEY ("A") REFERENCES "GalleryCategory"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "_GalleryCategoryToGalleryImage"
ADD CONSTRAINT "_GalleryCategoryToGalleryImage_B_fkey"
FOREIGN KEY ("B") REFERENCES "GalleryImage"("id") ON DELETE CASCADE ON UPDATE CASCADE;

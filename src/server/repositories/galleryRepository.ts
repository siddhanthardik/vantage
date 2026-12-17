import { cacheTag } from "next/cache";
import { prisma } from "@/lib/db/prisma";
import { normalizePhotoUrl } from "@/lib/team/formatters";
import { GalleryCategoryItem, GalleryImageItem } from "@/types/gallery";

export async function revalidateGalleryCache(): Promise<void> {
  try {
    const { revalidateTag, revalidatePath } = await import("next/cache");
    revalidateTag("gallery", { expire: 0 });
    revalidatePath("/gallery", "page");
    revalidatePath("/gallery");
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin/gallery");
  } catch (e) {
    console.warn("revalidateGalleryCache notice:", e);
  }
}

function slugifyCategory(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function mapCategory(row: any): GalleryCategoryItem {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    displayOrder: row.displayOrder,
    isActive: row.isActive,
    _count: row._count,
    createdAt: row.createdAt instanceof Date ? row.createdAt.toISOString() : row.createdAt,
    updatedAt: row.updatedAt instanceof Date ? row.updatedAt.toISOString() : row.updatedAt,
  };
}

function mapImage(row: any): GalleryImageItem {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    altText: row.altText,
    imageUrl: normalizePhotoUrl(row.imageUrl),
    isFeatured: row.isFeatured,
    isPublished: row.isPublished,
    displayOrder: row.displayOrder,
    categories: Array.isArray(row.categories)
      ? row.categories.map((c: any) => ({
          id: c.id,
          name: c.name,
          slug: c.slug,
          isActive: c.isActive,
        }))
      : [],
    createdAt: row.createdAt instanceof Date ? row.createdAt.toISOString() : row.createdAt,
    updatedAt: row.updatedAt instanceof Date ? row.updatedAt.toISOString() : row.updatedAt,
  };
}

export async function getPublishedGalleryData(): Promise<{
  categories: GalleryCategoryItem[];
  images: GalleryImageItem[];
}> {
  "use cache";
  cacheTag("gallery");

  if (!prisma) {
    throw new Error("Database client unavailable: cannot query gallery.");
  }

  const [categories, images] = await Promise.all([
    prisma.galleryCategory.findMany({
      where: { isActive: true },
      orderBy: [{ displayOrder: "asc" }, { name: "asc" }],
    }),
    prisma.galleryImage.findMany({
      where: { isPublished: true },
      orderBy: [{ isFeatured: "desc" }, { displayOrder: "asc" }, { createdAt: "desc" }],
      include: {
        categories: {
          where: { isActive: true },
          orderBy: { displayOrder: "asc" },
        },
      },
    }),
  ]);

  return {
    categories: categories.map(mapCategory),
    images: images.map(mapImage),
  };
}

export async function getAllGalleryCategories(): Promise<GalleryCategoryItem[]> {
  if (!prisma) throw new Error("Database client unavailable.");
  const rows = await prisma.galleryCategory.findMany({
    orderBy: [{ displayOrder: "asc" }, { name: "asc" }],
    include: { _count: { select: { images: true } } },
  });
  return rows.map(mapCategory);
}

export async function createGalleryCategory(data: {
  name: string;
  slug?: string;
  description?: string;
  displayOrder?: number;
  isActive?: boolean;
}): Promise<GalleryCategoryItem> {
  if (!prisma) throw new Error("Database client unavailable.");
  const name = data.name.trim();
  const slug = (data.slug?.trim() || slugifyCategory(name)) || `category-${Date.now()}`;

  const created = await prisma.galleryCategory.create({
    data: {
      name,
      slug,
      description: data.description?.trim() || null,
      displayOrder: Number.isFinite(Number(data.displayOrder))
        ? Number(data.displayOrder)
        : 0,
      isActive: data.isActive !== undefined ? Boolean(data.isActive) : true,
    },
  });

  await revalidateGalleryCache();
  return mapCategory(created);
}

export async function updateGalleryCategory(
  id: string,
  data: {
    name?: string;
    slug?: string;
    description?: string;
    displayOrder?: number;
    isActive?: boolean;
  }
): Promise<GalleryCategoryItem> {
  if (!prisma) throw new Error("Database client unavailable.");
  const updated = await prisma.galleryCategory.update({
    where: { id },
    data: {
      name: data.name !== undefined ? data.name.trim() : undefined,
      slug: data.slug !== undefined ? slugifyCategory(data.slug) : undefined,
      description:
        data.description !== undefined ? data.description.trim() || null : undefined,
      displayOrder:
        data.displayOrder !== undefined ? Number(data.displayOrder) : undefined,
      isActive: data.isActive !== undefined ? Boolean(data.isActive) : undefined,
    },
  });

  await revalidateGalleryCache();
  return mapCategory(updated);
}

export async function deleteGalleryCategory(id: string): Promise<boolean> {
  if (!prisma) throw new Error("Database client unavailable.");
  await prisma.galleryCategory.delete({ where: { id } });
  await revalidateGalleryCache();
  return true;
}

export async function getAllGalleryImages(): Promise<GalleryImageItem[]> {
  if (!prisma) throw new Error("Database client unavailable.");
  const rows = await prisma.galleryImage.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    include: {
      categories: { orderBy: { displayOrder: "asc" } },
    },
  });
  return rows.map(mapImage);
}

export async function createGalleryImage(data: {
  imageUrl: string;
  title?: string;
  description?: string;
  altText?: string;
  isFeatured?: boolean;
  isPublished?: boolean;
  displayOrder?: number;
  categoryIds?: string[];
}): Promise<GalleryImageItem> {
  if (!prisma) throw new Error("Database client unavailable.");
  const categoryIds = Array.isArray(data.categoryIds)
    ? data.categoryIds.filter(Boolean)
    : [];

  const created = await prisma.galleryImage.create({
    data: {
      imageUrl: normalizePhotoUrl(data.imageUrl.trim()),
      title: data.title?.trim() || null,
      description: data.description?.trim() || null,
      altText: data.altText?.trim() || null,
      isFeatured: Boolean(data.isFeatured),
      isPublished: Boolean(data.isPublished),
      displayOrder: Number.isFinite(Number(data.displayOrder))
        ? Number(data.displayOrder)
        : 0,
      categories:
        categoryIds.length > 0
          ? { connect: categoryIds.map((id) => ({ id })) }
          : undefined,
    },
    include: { categories: true },
  });

  await revalidateGalleryCache();
  return mapImage(created);
}

export async function updateGalleryImage(
  id: string,
  data: {
    imageUrl?: string;
    title?: string;
    description?: string;
    altText?: string;
    isFeatured?: boolean;
    isPublished?: boolean;
    displayOrder?: number;
    categoryIds?: string[];
  }
): Promise<GalleryImageItem> {
  if (!prisma) throw new Error("Database client unavailable.");

  const updated = await prisma.galleryImage.update({
    where: { id },
    data: {
      imageUrl:
        data.imageUrl !== undefined
          ? normalizePhotoUrl(data.imageUrl.trim())
          : undefined,
      title: data.title !== undefined ? data.title.trim() || null : undefined,
      description:
        data.description !== undefined ? data.description.trim() || null : undefined,
      altText: data.altText !== undefined ? data.altText.trim() || null : undefined,
      isFeatured: data.isFeatured !== undefined ? Boolean(data.isFeatured) : undefined,
      isPublished: data.isPublished !== undefined ? Boolean(data.isPublished) : undefined,
      displayOrder:
        data.displayOrder !== undefined ? Number(data.displayOrder) : undefined,
      categories:
        data.categoryIds !== undefined
          ? { set: data.categoryIds.filter(Boolean).map((cid) => ({ id: cid })) }
          : undefined,
    },
    include: { categories: true },
  });

  await revalidateGalleryCache();
  return mapImage(updated);
}

export async function deleteGalleryImage(id: string): Promise<boolean> {
  if (!prisma) throw new Error("Database client unavailable.");
  await prisma.galleryImage.delete({ where: { id } });
  await revalidateGalleryCache();
  return true;
}

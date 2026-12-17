import { cacheTag } from "next/cache";
import { prisma } from "@/lib/db/prisma";
import { normalizePhotoUrl } from "@/lib/team/formatters";
import { TestimonialItem, TestimonialFormData } from "@/types/testimonial";

export async function revalidateTestimonialCache(): Promise<void> {
  try {
    const { revalidateTag, revalidatePath } = await import("next/cache");
    revalidateTag("testimonials", { expire: 0 });
    revalidatePath("/testimonials", "page");
    revalidatePath("/testimonials");
    revalidatePath("/sitemap.xml");
    revalidatePath("/admin/testimonials");
  } catch (e) {
    console.warn("revalidateTestimonialCache notice:", e);
  }
}

function mapTestimonial(row: any): TestimonialItem {
  return {
    id: row.id,
    clientName: row.clientName,
    designation: row.designation,
    content: row.content,
    rating: row.rating,
    image: row.image ? normalizePhotoUrl(row.image) : null,
    category: row.category,
    testimonialDate: row.testimonialDate,
    isFeatured: row.isFeatured,
    isPublished: row.isPublished,
    displayOrder: row.displayOrder,
    createdAt: row.createdAt instanceof Date ? row.createdAt.toISOString() : row.createdAt,
    updatedAt: row.updatedAt instanceof Date ? row.updatedAt.toISOString() : row.updatedAt,
  };
}

export async function getPublishedTestimonials(): Promise<TestimonialItem[]> {
  "use cache";
  cacheTag("testimonials");

  if (!prisma) {
    throw new Error("Database client unavailable: cannot query published testimonials.");
  }

  const rows = await prisma.testimonial.findMany({
    where: { isPublished: true },
    orderBy: [{ isFeatured: "desc" }, { displayOrder: "asc" }, { createdAt: "desc" }],
  });

  return rows.map(mapTestimonial);
}

export async function getAllTestimonials(): Promise<TestimonialItem[]> {
  if (!prisma) {
    throw new Error("Database client unavailable: cannot query testimonials.");
  }

  const rows = await prisma.testimonial.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
  });

  return rows.map(mapTestimonial);
}

export async function getTestimonialById(id: string): Promise<TestimonialItem | null> {
  if (!prisma) {
    throw new Error("Database client unavailable.");
  }

  const row = await prisma.testimonial.findUnique({ where: { id } });
  return row ? mapTestimonial(row) : null;
}

export async function createTestimonial(
  data: Partial<TestimonialFormData>
): Promise<TestimonialItem> {
  if (!prisma) {
    throw new Error("Database client unavailable.");
  }

  const rating = Number(data.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error("Rating must be an integer between 1 and 5.");
  }

  const created = await prisma.testimonial.create({
    data: {
      clientName: (data.clientName || "").trim(),
      designation: data.designation?.trim() || null,
      content: (data.content || "").trim(),
      rating,
      image: data.image?.trim() ? normalizePhotoUrl(data.image.trim()) : null,
      category: data.category?.trim() || null,
      testimonialDate: data.testimonialDate?.trim() || null,
      isFeatured: Boolean(data.isFeatured),
      isPublished: Boolean(data.isPublished),
      displayOrder: Number.isFinite(Number(data.displayOrder))
        ? Number(data.displayOrder)
        : 0,
    },
  });

  await revalidateTestimonialCache();
  return mapTestimonial(created);
}

export async function updateTestimonial(
  id: string,
  data: Partial<TestimonialFormData>
): Promise<TestimonialItem> {
  if (!prisma) {
    throw new Error("Database client unavailable.");
  }

  if (data.rating !== undefined) {
    const rating = Number(data.rating);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      throw new Error("Rating must be an integer between 1 and 5.");
    }
  }

  const updated = await prisma.testimonial.update({
    where: { id },
    data: {
      clientName: data.clientName !== undefined ? data.clientName.trim() : undefined,
      designation:
        data.designation !== undefined ? data.designation.trim() || null : undefined,
      content: data.content !== undefined ? data.content.trim() : undefined,
      rating: data.rating !== undefined ? Number(data.rating) : undefined,
      image:
        data.image !== undefined
          ? data.image.trim()
            ? normalizePhotoUrl(data.image.trim())
            : null
          : undefined,
      category: data.category !== undefined ? data.category.trim() || null : undefined,
      testimonialDate:
        data.testimonialDate !== undefined
          ? data.testimonialDate.trim() || null
          : undefined,
      isFeatured: data.isFeatured !== undefined ? Boolean(data.isFeatured) : undefined,
      isPublished: data.isPublished !== undefined ? Boolean(data.isPublished) : undefined,
      displayOrder:
        data.displayOrder !== undefined ? Number(data.displayOrder) : undefined,
    },
  });

  await revalidateTestimonialCache();
  return mapTestimonial(updated);
}

export async function deleteTestimonial(id: string): Promise<boolean> {
  if (!prisma) {
    throw new Error("Database client unavailable.");
  }

  await prisma.testimonial.delete({ where: { id } });
  await revalidateTestimonialCache();
  return true;
}

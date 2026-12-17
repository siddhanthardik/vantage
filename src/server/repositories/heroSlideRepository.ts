import { cacheTag } from "next/cache";
import { prisma } from "@/lib/db/prisma";
import type {
  HeroSlideFormData,
  HeroSlideItem,
  HeroSliderSettings,
} from "@/types/heroSlide";

export function normalizeHeroImagePath(url?: string | null): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (/^\/?uploads\//i.test(trimmed)) {
    return trimmed.replace(/^\/?uploads\//i, "/uploads/");
  }
  return trimmed;
}

export function isValidHeroCtaUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export async function revalidateHeroSliderCache(): Promise<void> {
  try {
    const { revalidateTag, revalidatePath } = await import("next/cache");
    revalidateTag("hero-slider", { expire: 0 });
    revalidateTag("business-settings", { expire: 0 });
    revalidatePath("/", "page");
    revalidatePath("/admin/homepage/hero-slider");
  } catch (e) {
    console.warn("revalidateHeroSliderCache notice:", e);
  }
}

export async function getPublishedHeroSlides(): Promise<HeroSlideItem[]> {
  "use cache";
  cacheTag("hero-slider");

  const rows = await prisma.heroSlide.findMany({
    where: { isPublished: true },
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
  });

  return rows.map((r: any) => ({
    ...r,
    desktopImage: normalizeHeroImagePath(r.desktopImage),
    mobileImage: r.mobileImage ? normalizeHeroImagePath(r.mobileImage) : null,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  }));
}

export async function getHeroSliderSettings(): Promise<HeroSliderSettings> {
  "use cache";
  cacheTag("hero-slider", "business-settings");

  try {
    const settings = await prisma.businessSettings.findFirst({
      select: {
        heroSliderEnabled: true,
        heroSliderAutoplay: true,
        heroSliderDurationMs: true,
      },
    });
    if (settings) {
      return {
        heroSliderEnabled: settings.heroSliderEnabled,
        heroSliderAutoplay: settings.heroSliderAutoplay,
        heroSliderDurationMs: settings.heroSliderDurationMs,
      };
    }
  } catch (e) {
    console.error("Failed to load hero slider settings:", e);
  }

  return {
    heroSliderEnabled: true,
    heroSliderAutoplay: true,
    heroSliderDurationMs: 6000,
  };
}

export async function getAllHeroSlides(): Promise<HeroSlideItem[]> {
  const rows = await prisma.heroSlide.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
  });

  return rows.map((r: any) => ({
    ...r,
    desktopImage: normalizeHeroImagePath(r.desktopImage),
    mobileImage: r.mobileImage ? normalizeHeroImagePath(r.mobileImage) : null,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  }));
}

export async function getHeroSlideById(id: string): Promise<HeroSlideItem | null> {
  const row = await prisma.heroSlide.findUnique({ where: { id } });
  if (!row) return null;
  return {
    ...row,
    desktopImage: normalizeHeroImagePath(row.desktopImage),
    mobileImage: row.mobileImage ? normalizeHeroImagePath(row.mobileImage) : null,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export async function createHeroSlide(
  data: Partial<HeroSlideFormData>
): Promise<HeroSlideItem> {
  const created = await prisma.heroSlide.create({
    data: {
      eyebrow: data.eyebrow?.trim() || null,
      headline: data.headline?.trim() || "Untitled Slide",
      description: data.description?.trim() || "",
      desktopImage: normalizeHeroImagePath(data.desktopImage),
      mobileImage: data.mobileImage?.trim()
        ? normalizeHeroImagePath(data.mobileImage)
        : null,
      imageAlt: data.imageAlt?.trim() || null,
      primaryCtaEnabled: Boolean(data.primaryCtaEnabled),
      primaryCtaLabel: data.primaryCtaLabel?.trim() || null,
      primaryCtaUrl: data.primaryCtaUrl?.trim() || null,
      primaryCtaStyle: data.primaryCtaStyle === "secondary" ? "secondary" : "primary",
      primaryCtaNewTab: Boolean(data.primaryCtaNewTab),
      secondaryCtaEnabled: Boolean(data.secondaryCtaEnabled),
      secondaryCtaLabel: data.secondaryCtaLabel?.trim() || null,
      secondaryCtaUrl: data.secondaryCtaUrl?.trim() || null,
      secondaryCtaStyle:
        data.secondaryCtaStyle === "primary" ? "primary" : "secondary",
      secondaryCtaNewTab: Boolean(data.secondaryCtaNewTab),
      textAlignment: ["left", "center", "right"].includes(data.textAlignment || "")
        ? (data.textAlignment as string)
        : "left",
      textPosition: ["top", "center", "bottom"].includes(data.textPosition || "")
        ? (data.textPosition as string)
        : "center",
      overlayIntensity: ["light", "medium", "dark"].includes(
        data.overlayIntensity || ""
      )
        ? (data.overlayIntensity as string)
        : "medium",
      displayOrder:
        typeof data.displayOrder === "number" ? data.displayOrder : 0,
      isPublished: Boolean(data.isPublished),
    },
  });

  await revalidateHeroSliderCache();

  return {
    ...created,
    createdAt: created.createdAt.toISOString(),
    updatedAt: created.updatedAt.toISOString(),
  };
}

export async function updateHeroSlide(
  id: string,
  data: Partial<HeroSlideFormData>
): Promise<HeroSlideItem> {
  const existing = await prisma.heroSlide.findUnique({ where: { id } });
  if (!existing) {
    throw new Error("Hero slide not found.");
  }

  const updated = await prisma.heroSlide.update({
    where: { id },
    data: {
      ...(data.eyebrow !== undefined && {
        eyebrow: data.eyebrow?.trim() || null,
      }),
      ...(data.headline !== undefined && { headline: data.headline.trim() }),
      ...(data.description !== undefined && {
        description: data.description.trim(),
      }),
      ...(data.desktopImage !== undefined && {
        desktopImage: normalizeHeroImagePath(data.desktopImage),
      }),
      ...(data.mobileImage !== undefined && {
        mobileImage: data.mobileImage?.trim()
          ? normalizeHeroImagePath(data.mobileImage)
          : null,
      }),
      ...(data.imageAlt !== undefined && {
        imageAlt: data.imageAlt?.trim() || null,
      }),
      ...(data.primaryCtaEnabled !== undefined && {
        primaryCtaEnabled: Boolean(data.primaryCtaEnabled),
      }),
      ...(data.primaryCtaLabel !== undefined && {
        primaryCtaLabel: data.primaryCtaLabel?.trim() || null,
      }),
      ...(data.primaryCtaUrl !== undefined && {
        primaryCtaUrl: data.primaryCtaUrl?.trim() || null,
      }),
      ...(data.primaryCtaStyle !== undefined && {
        primaryCtaStyle:
          data.primaryCtaStyle === "secondary" ? "secondary" : "primary",
      }),
      ...(data.primaryCtaNewTab !== undefined && {
        primaryCtaNewTab: Boolean(data.primaryCtaNewTab),
      }),
      ...(data.secondaryCtaEnabled !== undefined && {
        secondaryCtaEnabled: Boolean(data.secondaryCtaEnabled),
      }),
      ...(data.secondaryCtaLabel !== undefined && {
        secondaryCtaLabel: data.secondaryCtaLabel?.trim() || null,
      }),
      ...(data.secondaryCtaUrl !== undefined && {
        secondaryCtaUrl: data.secondaryCtaUrl?.trim() || null,
      }),
      ...(data.secondaryCtaStyle !== undefined && {
        secondaryCtaStyle:
          data.secondaryCtaStyle === "primary" ? "primary" : "secondary",
      }),
      ...(data.secondaryCtaNewTab !== undefined && {
        secondaryCtaNewTab: Boolean(data.secondaryCtaNewTab),
      }),
      ...(data.textAlignment !== undefined && {
        textAlignment: ["left", "center", "right"].includes(data.textAlignment)
          ? data.textAlignment
          : existing.textAlignment,
      }),
      ...(data.textPosition !== undefined && {
        textPosition: ["top", "center", "bottom"].includes(data.textPosition)
          ? data.textPosition
          : existing.textPosition,
      }),
      ...(data.overlayIntensity !== undefined && {
        overlayIntensity: ["light", "medium", "dark"].includes(
          data.overlayIntensity
        )
          ? data.overlayIntensity
          : existing.overlayIntensity,
      }),
      ...(data.displayOrder !== undefined && {
        displayOrder: Number(data.displayOrder) || 0,
      }),
      ...(data.isPublished !== undefined && {
        isPublished: Boolean(data.isPublished),
      }),
    },
  });

  await revalidateHeroSliderCache();

  return {
    ...updated,
    createdAt: updated.createdAt.toISOString(),
    updatedAt: updated.updatedAt.toISOString(),
  };
}

export async function deleteHeroSlide(id: string): Promise<boolean> {
  await prisma.heroSlide.delete({ where: { id } });
  await revalidateHeroSliderCache();
  return true;
}

export async function reorderHeroSlides(orderedIds: string[]): Promise<void> {
  await prisma.$transaction(
    orderedIds.map((id, idx) =>
      prisma.heroSlide.update({
        where: { id },
        data: { displayOrder: idx },
      })
    )
  );
  await revalidateHeroSliderCache();
}

export async function updateHeroSliderSettings(
  data: Partial<HeroSliderSettings>
): Promise<HeroSliderSettings> {
  const existing = await prisma.businessSettings.findFirst();
  const clampedDuration =
    typeof data.heroSliderDurationMs === "number"
      ? Math.min(15000, Math.max(2000, Math.round(data.heroSliderDurationMs)))
      : undefined;

  if (!existing) {
    const created = await prisma.businessSettings.create({
      data: {
        id: "default",
        heroSliderEnabled:
          data.heroSliderEnabled !== undefined ? data.heroSliderEnabled : true,
        heroSliderAutoplay:
          data.heroSliderAutoplay !== undefined
            ? data.heroSliderAutoplay
            : true,
        heroSliderDurationMs: clampedDuration ?? 6000,
      },
    });
    await revalidateHeroSliderCache();
    return {
      heroSliderEnabled: created.heroSliderEnabled,
      heroSliderAutoplay: created.heroSliderAutoplay,
      heroSliderDurationMs: created.heroSliderDurationMs,
    };
  }

  const updated = await prisma.businessSettings.update({
    where: { id: existing.id },
    data: {
      ...(data.heroSliderEnabled !== undefined && {
        heroSliderEnabled: Boolean(data.heroSliderEnabled),
      }),
      ...(data.heroSliderAutoplay !== undefined && {
        heroSliderAutoplay: Boolean(data.heroSliderAutoplay),
      }),
      ...(clampedDuration !== undefined && {
        heroSliderDurationMs: clampedDuration,
      }),
    },
  });

  await revalidateHeroSliderCache();
  return {
    heroSliderEnabled: updated.heroSliderEnabled,
    heroSliderAutoplay: updated.heroSliderAutoplay,
    heroSliderDurationMs: updated.heroSliderDurationMs,
  };
}

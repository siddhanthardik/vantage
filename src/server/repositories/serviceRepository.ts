import { cacheTag } from "next/cache";
import { ServiceItem, ServiceFormData, BusinessSettingsData } from "@/types/service";
import { prisma } from "@/lib/db/prisma";
import { normalizePhotoUrl } from "@/lib/team/formatters";

/**
 * Universal Cache Invalidation helper for Services data
 * Invalidates Cache Components tags and public/admin route caches
 */
export async function revalidateServiceCache(slug?: string): Promise<void> {
  try {
    const { revalidateTag, revalidatePath } = await import("next/cache");
    // Next.js 16: { expire: 0 } ensures immediate freshness with zero stale content served
    revalidateTag("published-services", { expire: 0 });
    if (slug) {
      revalidateTag(`service-${slug}`, { expire: 0 });
      revalidatePath(`/services/${slug}`, "page");
      revalidatePath(`/services/${slug}`);
    }
    revalidatePath("/services/[slug]", "page");
    revalidatePath("/services", "page");
    revalidatePath("/services");
    revalidatePath("/", "page");
    revalidatePath("/", "layout");
    revalidatePath("/admin/services");
  } catch (e) {
    console.warn("revalidateServiceCache notice:", e);
  }
}

/**
 * Universal Cache Invalidation helper for Business Settings & Homepage Hero data
 */
export async function revalidateBusinessSettingsCache(): Promise<void> {
  try {
    const { revalidateTag, revalidatePath } = await import("next/cache");
    // Next.js 16: { expire: 0 } guarantees immediate freshness across homepage, header, footer
    revalidateTag("business-settings", { expire: 0 });
    revalidatePath("/", "layout");
    revalidatePath("/", "page");
    revalidatePath("/");
    revalidatePath("/contact");
    revalidatePath("/consultation");
    revalidatePath("/admin/settings");
  } catch (e) {
    console.warn("revalidateBusinessSettingsCache notice:", e);
  }
}

/**
 * Canonical URL redirects for retired service slugs.
 * Ensures strict SEO preservation, no redirect loops, and proper fallback to /services
 * when no 1:1 canonical equivalent exists.
 */
export const SLUG_REDIRECTS: Record<string, string> = {
  "insurance": "/services/risk-management-insurance",
  "investment-advisory": "/services/investment-solutions",
  "tax-planning": "/services/tax-advisory",
  "loans": "/services/strategic-financing",
  "portfolio-reviews": "/services/ongoing-portfolio-reviews",
  "wealth-planning": "/services",
  "family-wealth-legacy": "/services",
};

/**
 * Sensible defaults matching the approved Vantage Wealth content.
 * Used if database row has not yet been seeded.
 */
export const DEFAULT_BUSINESS_SETTINGS: BusinessSettingsData = {
  companyName: "Vantage Wealth",
  tagline: "A Clearer Perspective on Your Wealth",
  phone: "+91 98765 43210",
  email: "hello@vantagewealth.in",
  address: "New Delhi, India",
  consultationUrl: "/consultation",
  copyrightNotice: "© Vantage Wealth. All rights reserved.",
  heroHeading: "A Clearer Perspective on Your Wealth.",
  heroSubheading: "Integrated financial solutions to help you grow, protect and preserve your wealth.",
  heroNarrative: "",
  heroImageUrl: "/images/home/hero-advisory.png",
  heroImageAlt: "Vantage Wealth Senior Advisory Counsel",
  heroImagePosition: "object-center",
  heroCtaText: "Book a Consultation",
  heroCtaUrl: "/consultation",
  aboutEyebrow: "ABOUT VANTAGE WEALTH",
  aboutHeading: "A More Thoughtful Approach to Managing Your Wealth.",
  aboutNarrative:
    "At Vantage Wealth, we believe financial decisions should never be viewed in isolation. Investments, protection, taxation, borrowing and retirement planning are all connected, and each plays an important role in shaping your financial future.\n\nWe work with individuals and families to bring these decisions together through a considered, personalised approach. Our aim is to understand what matters to you, help you make informed choices and build a financial strategy that evolves with your life.",
  aboutClosingStatement:
    "Because wealth is not just about what you accumulate. It is also about what you protect, the choices you make and the future you create.",
  aboutCtaText: "DISCOVER VANTAGE WEALTH",
  aboutCtaUrl: "/about",
  aboutImageUrl: "/images/about/vantage-headquarters.png",
  aboutImageAlt: "Vantage Wealth Advisory Office",
  aboutImagePosition: "object-center",
  aboutPublished: true,
  aboutPageData: {
    section1Heading: "About Vantage Wealth",
    section1Subheading: "Integrated Financial Solutions. Thoughtful Wealth Decisions.",
    section1Body:
      "Born from a personal investing journey and backed by decades of financial leadership experience, Vantage Wealth was founded on a simple belief: financial well-being requires more than choosing the right investments. It calls for clarity, discipline and a connected approach to financial decisions.\n\nGuided by our philosophy of Protect. Perform. Preserve., we bring together investment solutions, risk protection, strategic financing, tax planning support and retirement solutions to help individuals and families build a stronger financial future.",
    section2Heading: "Who We Serve",
    section2Subheading:
      "Financial Solutions for Every Stage of Your Professional Journey",
    section2Body:
      "We work with young professionals building their financial foundations, established professionals focused on growing and managing wealth, and individuals approaching retirement who seek financial independence and lasting security.\n\nEach stage brings unique opportunities, responsibilities and financial priorities. Our focus is on connecting clients with relevant solutions that reflect their ambitions, circumstances and evolving needs.",
    section3Heading: "Why Vantage Wealth",
    section3Subheading:
      "Professional Expertise. Personal Understanding. Lasting Relationships.",
    section3Body:
      "What sets Vantage Wealth apart is the combination of professional credibility, practical investment experience and a genuine commitment to understanding each client's financial needs.\n\nBacked by 3 decades of leadership experience in global financial institutions, team of Chartered Accountants with specialised knowledge, we bring financial discipline and a relationship-led approach to every engagement.\n\nWe take the time to listen, simplify complex choices and help clients make informed decisions, building relationships founded on trust, transparency and long-term commitment.",
    section4Heading: "Our Approach & Commitment",
    section4Subheading:
      "Understanding Your Needs. Connecting the Right Solutions.",
    section4Body:
      "We begin by understanding your financial goals, existing investments, commitments and future priorities. We then assess your needs and connect you with suitable solutions across investments, protection, financing and retirement.\n\nOur commitment extends beyond individual transactions through ongoing engagement, periodic reviews and transparent communication, helping you navigate changing financial needs with clarity and confidence.",
    section5Heading: "Our Leadership Team",
    section5Subheading:
      "Experienced Professionals. Shared Values. One Commitment.",
    section5Intro:
      "At Vantage Wealth, we believe that trusted financial relationships are built on experience, integrity and a deep understanding of our clients' needs.\n\nOur leadership team brings together diverse professional expertise, practical experience and a shared commitment to delivering thoughtful, personalised financial solutions.\n\nUnited by our philosophy of Protect. Perform. Preserve., we aim to simplify financial decisions, build lasting relationships and help clients pursue their financial aspirations with confidence.",
    mentorsHeading: "Our Mentors",
    mentorsSubheading: "Experienced Perspectives Guiding Our Practice.",
  },
  aboutPillars: [
    {
      title: "Who We Are",
      description:
        "An Indian wealth advisory practice focused on bringing investment, protection, financing, tax and retirement decisions into one coherent view.",
    },
    {
      title: "Who We Serve",
      description:
        "Individuals, salaried professionals, business owners and families seeking structured, long-term financial guidance.",
    },
    {
      title: "Why Choose Vantage Wealth",
      description:
        "Objective recommendations shaped around your priorities and liquidity needs rather than isolated product sales.",
    },
    {
      title: "Our Approach",
      description:
        "Every decision is evaluated in context—balancing protection, capital growth, tax efficiency and ongoing review.",
    },
  ],
  leadershipEyebrow: "OUR LEADERSHIP TEAM",
  leadershipHeading: "Experienced Professionals Guiding Your Wealth.",
  leadershipSubheading:
    "Our advisory practice brings together seasoned professionals focused on disciplined planning and long-term relationships.",
  philosophyEyebrow: "OUR PHILOSOPHY",
  philosophyHeading: "Protect. Perform. Preserve.",
  philosophySubheading:
    "A connected approach to financial well-being, from safeguarding what matters to building and sustaining your future.",
  philosophyPillars: [
    {
      key: "PROTECT",
      title: "Protect",
      subtitle: "Safeguard what matters.",
      description:
        "Protect your family, assets and financial commitments by understanding risks and exploring suitable protection solutions.",
      scope: "Family • Health • Assets",
      image: "/images/services/wealth-protection-hero.png",
    },
    {
      key: "PERFORM",
      title: "Perform",
      subtitle: "Make Your Wealth Work.",
      description:
        "Pursue your financial aspirations through disciplined investments, efficient financing and informed tax decisions.",
      scope: "Investments • Financing • Tax",
      image: "/images/home/philosophy-perform.png",
    },
    {
      key: "PRESERVE",
      title: "Preserve",
      subtitle: "Secure Your Financial Future.",
      description:
        "Prepare for retirement, manage long-term financial needs and maintain financial confidence through life's transitions.",
      scope: "Retirement • Income • Continuity",
      image: "/images/home/philosophy-preserve.png",
    },
  ],
  howWeWorkEyebrow: "HOW WE WORK",
  howWeWorkHeading: "A Considered Process Around Your Goals.",
  howWeWorkSubheading:
    "Four structured stages that bring clarity, coordination and continuity to your financial decisions.",
  howWeWorkSteps: [
    {
      step: "01",
      title: "UNDERSTAND",
      description: "Understand the client's circumstances, priorities and objectives.",
    },
    {
      step: "02",
      title: "EVALUATE",
      description: "Review existing arrangements and relevant considerations.",
    },
    {
      step: "03",
      title: "CONNECT",
      description: "Coordinate appropriate solutions and professional expertise.",
    },
    {
      step: "04",
      title: "REVIEW",
      description: "Revisit arrangements as circumstances and needs evolve.",
    },
  ],
  whatsappEnabled: false,
  whatsappUrl: "",
  whatsappMessage: "",
  whatsappTooltip: "Chat with us on WhatsApp",
};

/**
 * PostgreSQL is the SINGLE authoritative source of truth for all published CMS services.
 * Runtime JSON fallback has been completely removed.
 * Returns an empty array if no services are published.
 * Throws an explicit error if database connection fails.
 */
export async function getPublishedServices(): Promise<ServiceItem[]> {
  "use cache";
  try {
    cacheTag("published-services");
  } catch {}

  if (!prisma) {
    throw new Error("Database client unavailable: cannot query published services without PostgreSQL connection.");
  }

  const dbServices = await prisma.service.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { displayOrder: "asc" },
  });

  return (dbServices as unknown as ServiceItem[]) || [];
}

/**
 * Retrieves published services grouped by 3P Philosophy Pillar (PROTECT, PERFORM, PRESERVE),
 * ordered within each pillar by pillarOrder asc, then displayOrder asc.
 */
export async function getPublishedServicesByPillar(): Promise<{
  PROTECT: ServiceItem[];
  PERFORM: ServiceItem[];
  PRESERVE: ServiceItem[];
}> {
  "use cache";
  try {
    cacheTag("published-services");
  } catch {}

  if (!prisma) {
    throw new Error("Database client unavailable: cannot query published services without PostgreSQL connection.");
  }

  const dbServices = await prisma.service.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ pillarOrder: "asc" }, { displayOrder: "asc" }, { title: "asc" }],
  });

  const grouped = {
    PROTECT: [] as ServiceItem[],
    PERFORM: [] as ServiceItem[],
    PRESERVE: [] as ServiceItem[],
  };

  for (const srv of dbServices as unknown as ServiceItem[]) {
    if (srv.pillarCategory === "PROTECT") {
      grouped.PROTECT.push(srv);
    } else if (srv.pillarCategory === "PRESERVE") {
      grouped.PRESERVE.push(srv);
    } else {
      grouped.PERFORM.push(srv);
    }
  }

  return grouped;
}

/**
 * Retrieves all services from PostgreSQL regardless of status.
 */
export async function getAllServices(): Promise<ServiceItem[]> {
  if (!prisma) {
    throw new Error("Database client unavailable: cannot query all services without PostgreSQL connection.");
  }

  const dbServices = await prisma.service.findMany({
    orderBy: { displayOrder: "asc" },
  });

  return (dbServices as unknown as ServiceItem[]) || [];
}

/**
 * Retrieves a single service by slug from PostgreSQL.
 * Returns null if not found.
 */
export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  "use cache";
  try {
    cacheTag(`service-${slug}`, "published-services");
  } catch {}

  if (!prisma) {
    throw new Error("Database client unavailable: cannot query service without PostgreSQL connection.");
  }

  const cleanSlug = slug.trim().toLowerCase();

  const service = await prisma.service.findUnique({
    where: { slug: cleanSlug },
  });

  return (service as unknown as ServiceItem) || null;
}

/**
 * Retrieves a service by unique ID from PostgreSQL.
 */
export async function getServiceById(id: string): Promise<ServiceItem | null> {
  if (!prisma) {
    throw new Error("Database client unavailable: cannot query service by ID without PostgreSQL connection.");
  }

  const service = await prisma.service.findUnique({
    where: { id },
  });

  return (service as unknown as ServiceItem) || null;
}

/**
 * Creates a new service directly in PostgreSQL.
 */
export async function createService(formData: ServiceFormData): Promise<ServiceItem> {
  if (!prisma) {
    throw new Error("Database client unavailable: cannot create service without PostgreSQL connection.");
  }

  const now = new Date();
  const newSlug = formData.slug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-");

  const newId = `srv_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  const existing = await prisma.service.findUnique({ where: { slug: newSlug } });
  if (existing) {
    throw new Error(`A service with the slug "${newSlug}" already exists in PostgreSQL.`);
  }

  const maxOrderAgg = await prisma.service.aggregate({
    _max: { displayOrder: true },
  });
  const nextOrder =
    typeof formData.displayOrder === "number"
      ? formData.displayOrder
      : (maxOrderAgg._max.displayOrder || 0) + 1;

  const targetPillar = formData.pillarCategory || "PERFORM";
  const maxPillarOrderAgg = await prisma.service.aggregate({
    where: { pillarCategory: targetPillar },
    _max: { pillarOrder: true },
  });
  const nextPillarOrder =
    typeof formData.pillarOrder === "number"
      ? formData.pillarOrder
      : (maxPillarOrderAgg._max.pillarOrder || 0) + 1;

  const normalizedFeatures = Array.isArray(formData.features)
    ? formData.features.map((f) => ({
        ...f,
        image: f.image ? normalizePhotoUrl(f.image) : f.image,
      }))
    : [];

  const created = await prisma.service.create({
    data: {
      id: newId,
      slug: newSlug,
      title: formData.title.trim(),
      shortDesc: formData.shortDesc.trim(),
      fullDesc: formData.fullDesc || null,
      heroHeading: formData.heroHeading || formData.title.trim(),
      heroSubtext: formData.heroSubtext || formData.shortDesc.trim(),
      heroImage: formData.heroImage ? normalizePhotoUrl(formData.heroImage) : "/images/services/investment-advisory-hero.png",
      heroImageAlt: formData.heroImageAlt ? formData.heroImageAlt.trim() : null,
      thumbnailImage: formData.thumbnailImage ? normalizePhotoUrl(formData.thumbnailImage) : "/images/services/investment-advisory.png",
      thumbnailAlt: formData.thumbnailAlt ? formData.thumbnailAlt.trim() : null,
      iconName: formData.iconName || "LineChart",
      pillarCategory: targetPillar,
      pillarOrder: nextPillarOrder,
      contentHeading: formData.contentHeading ? formData.contentHeading.trim() : null,
      benefits: (formData.benefits as any) || [],
      features: normalizedFeatures as any,
      processHeading: formData.processHeading ? formData.processHeading.trim() : null,
      processSubtext: formData.processSubtext ? formData.processSubtext.trim() : null,
      processSteps: (formData.processSteps as any) || [],
      whoWeHelpHeading: formData.whoWeHelpHeading ? formData.whoWeHelpHeading.trim() : null,
      whoWeHelp: (formData.whoWeHelp as any) || [],
      faqs: (formData.faqs as any) || [],
      contentSections: (formData.contentSections as any) || [],
      ctaHeading: formData.ctaHeading || `Let's Build Your ${formData.title.trim()} Plan`,
      ctaDescription: formData.ctaDescription ? formData.ctaDescription.trim() : null,
      ctaButtonText: formData.ctaButtonText || "Book a Consultation",
      ctaButtonUrl: formData.ctaButtonUrl || "/consultation",
      seoTitle: formData.seoTitle || `${formData.title.trim()} | Vantage Wealth`,
      seoDescription: formData.seoDescription || formData.shortDesc.trim(),
      ogImage: formData.ogImage ? normalizePhotoUrl(formData.ogImage) : (formData.heroImage ? normalizePhotoUrl(formData.heroImage) : null),
      status: formData.status || "DRAFT",
      displayOrder: nextOrder,
      createdAt: now,
      updatedAt: now,
    },
  });

  await revalidateServiceCache(created.slug);

  return created as unknown as ServiceItem;
}

/**
 * Updates an existing service directly in PostgreSQL.
 */
export async function updateService(id: string, formData: Partial<ServiceFormData>): Promise<ServiceItem> {
  if (!prisma) {
    throw new Error("Database client unavailable: cannot update service without PostgreSQL connection.");
  }

  const existing = await prisma.service.findUnique({ where: { id } });
  if (!existing) {
    throw new Error(`Service with ID "${id}" does not exist in PostgreSQL.`);
  }

  let finalSlug = existing.slug;
  if (formData.slug && formData.slug !== existing.slug) {
    const checkSlug = formData.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-");

    const duplicate = await prisma.service.findFirst({
      where: { slug: checkSlug, NOT: { id } },
    });
    if (duplicate) {
      throw new Error(`Slug "${checkSlug}" is already in use by another service.`);
    }
    // Preserve legacy URL via permanent redirect if a published service slug changes
    if (existing.status === "PUBLISHED") {
      SLUG_REDIRECTS[existing.slug] = `/services/${checkSlug}`;
    }
    finalSlug = checkSlug;
  }

  const updateData: any = {
    updatedAt: new Date(),
  };

  if (formData.title !== undefined) updateData.title = formData.title.trim();
  if (formData.slug !== undefined) updateData.slug = finalSlug;
  if (formData.shortDesc !== undefined) updateData.shortDesc = formData.shortDesc.trim();
  if (formData.fullDesc !== undefined) updateData.fullDesc = formData.fullDesc || null;
  if (formData.heroHeading !== undefined) updateData.heroHeading = formData.heroHeading || null;
  if (formData.heroSubtext !== undefined) updateData.heroSubtext = formData.heroSubtext || null;
  if (formData.heroImage !== undefined) updateData.heroImage = formData.heroImage ? normalizePhotoUrl(formData.heroImage) : null;
  if (formData.heroImageAlt !== undefined) updateData.heroImageAlt = formData.heroImageAlt ? formData.heroImageAlt.trim() : null;
  if (formData.thumbnailImage !== undefined) updateData.thumbnailImage = formData.thumbnailImage ? normalizePhotoUrl(formData.thumbnailImage) : null;
  if (formData.thumbnailAlt !== undefined) updateData.thumbnailAlt = formData.thumbnailAlt ? formData.thumbnailAlt.trim() : null;
  if (formData.iconName !== undefined) updateData.iconName = formData.iconName || null;
  if (formData.pillarCategory !== undefined) updateData.pillarCategory = formData.pillarCategory;
  if (formData.pillarOrder !== undefined) updateData.pillarOrder = formData.pillarOrder;
  if (formData.contentHeading !== undefined) updateData.contentHeading = formData.contentHeading ? formData.contentHeading.trim() : null;
  if (formData.benefits !== undefined) updateData.benefits = formData.benefits;
  if (formData.features !== undefined) {
    updateData.features = Array.isArray(formData.features)
      ? formData.features.map((f) => ({
          ...f,
          image: f.image ? normalizePhotoUrl(f.image) : f.image,
        }))
      : formData.features;
  }
  if (formData.processHeading !== undefined) updateData.processHeading = formData.processHeading ? formData.processHeading.trim() : null;
  if (formData.processSubtext !== undefined) updateData.processSubtext = formData.processSubtext ? formData.processSubtext.trim() : null;
  if (formData.processSteps !== undefined) updateData.processSteps = formData.processSteps;
  if (formData.whoWeHelpHeading !== undefined) updateData.whoWeHelpHeading = formData.whoWeHelpHeading ? formData.whoWeHelpHeading.trim() : null;
  if (formData.whoWeHelp !== undefined) updateData.whoWeHelp = formData.whoWeHelp;
  if (formData.faqs !== undefined) updateData.faqs = formData.faqs;
  if (formData.contentSections !== undefined) updateData.contentSections = formData.contentSections;
  if (formData.ctaHeading !== undefined) updateData.ctaHeading = formData.ctaHeading || null;
  if (formData.ctaDescription !== undefined) updateData.ctaDescription = formData.ctaDescription ? formData.ctaDescription.trim() : null;
  if (formData.ctaButtonText !== undefined) updateData.ctaButtonText = formData.ctaButtonText || null;
  if (formData.ctaButtonUrl !== undefined) updateData.ctaButtonUrl = formData.ctaButtonUrl || null;
  if (formData.seoTitle !== undefined) updateData.seoTitle = formData.seoTitle || null;
  if (formData.seoDescription !== undefined) updateData.seoDescription = formData.seoDescription || null;
  if (formData.ogImage !== undefined) updateData.ogImage = formData.ogImage ? normalizePhotoUrl(formData.ogImage) : null;
  if (formData.status !== undefined) updateData.status = formData.status;
  if (formData.displayOrder !== undefined) updateData.displayOrder = formData.displayOrder;

  const updated = await prisma.service.update({
    where: { id },
    data: updateData,
  });

  await revalidateServiceCache(updated.slug);
  if (existing.slug !== updated.slug) {
    await revalidateServiceCache(existing.slug);
  }

  return updated as unknown as ServiceItem;
}

/**
 * Deletes a service from PostgreSQL.
 */
export async function deleteService(id: string): Promise<boolean> {
  if (!prisma) {
    throw new Error("Database client unavailable: cannot delete service without PostgreSQL connection.");
  }

  const existing = await prisma.service.findUnique({ where: { id } });

  await prisma.service.delete({
    where: { id },
  });

  await revalidateServiceCache(existing?.slug);

  return true;
}

/**
 * Toggles service publish status in PostgreSQL.
 */
export async function togglePublishStatus(id: string): Promise<ServiceItem> {
  const service = await getServiceById(id);
  if (!service) throw new Error("Service not found in database.");

  const newStatus = service.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
  return updateService(id, { status: newStatus });
}

/**
 * Reorders services in PostgreSQL.
 */
export async function reorderServices(orderedIds: string[]): Promise<void> {
  if (!prisma) {
    throw new Error("Database client unavailable: cannot reorder services without PostgreSQL connection.");
  }

  for (let i = 0; i < orderedIds.length; i++) {
    await prisma.service.update({
      where: { id: orderedIds[i] },
      data: { displayOrder: i + 1 },
    });
  }

  await revalidateServiceCache();
}

/**
 * Retrieves global Business Settings from PostgreSQL.
 * Includes complete Homepage Hero CMS configuration.
 * Returns sensible defaults if the database row is not yet initialized.
 * Throws an explicit error if database connection fails.
 */
export async function getBusinessSettings(): Promise<BusinessSettingsData> {
  "use cache";
  cacheTag("business-settings");

  if (!prisma) {
    throw new Error("Database client unavailable: cannot query business settings without PostgreSQL connection.");
  }

  const settings = await prisma.businessSettings.findUnique({
    where: { id: "default" },
  });

  if (!settings) {
    return DEFAULT_BUSINESS_SETTINGS;
  }

  return {
    companyName: settings.companyName,
    tagline: settings.tagline,
    phone: settings.phone,
    email: settings.email,
    address: settings.address,
    consultationUrl: settings.consultationUrl,
    copyrightNotice: settings.copyrightNotice,
    heroHeading: settings.heroHeading || DEFAULT_BUSINESS_SETTINGS.heroHeading,
    heroSubheading: settings.heroSubheading || DEFAULT_BUSINESS_SETTINGS.heroSubheading,
    heroNarrative: settings.heroNarrative ?? "",
    heroImageUrl: settings.heroImageUrl || DEFAULT_BUSINESS_SETTINGS.heroImageUrl,
    heroImageAlt: settings.heroImageAlt || DEFAULT_BUSINESS_SETTINGS.heroImageAlt,
    heroImagePosition: settings.heroImagePosition || DEFAULT_BUSINESS_SETTINGS.heroImagePosition,
    heroCtaText: settings.heroCtaText || DEFAULT_BUSINESS_SETTINGS.heroCtaText,
    heroCtaUrl: settings.heroCtaUrl || DEFAULT_BUSINESS_SETTINGS.heroCtaUrl,
    aboutEyebrow: settings.aboutEyebrow || DEFAULT_BUSINESS_SETTINGS.aboutEyebrow,
    aboutHeading: settings.aboutHeading || DEFAULT_BUSINESS_SETTINGS.aboutHeading,
    aboutNarrative: settings.aboutNarrative ?? DEFAULT_BUSINESS_SETTINGS.aboutNarrative,
    aboutClosingStatement: settings.aboutClosingStatement ?? DEFAULT_BUSINESS_SETTINGS.aboutClosingStatement,
    aboutCtaText: settings.aboutCtaText || DEFAULT_BUSINESS_SETTINGS.aboutCtaText,
    aboutCtaUrl: settings.aboutCtaUrl || DEFAULT_BUSINESS_SETTINGS.aboutCtaUrl,
    aboutImageUrl: settings.aboutImageUrl || DEFAULT_BUSINESS_SETTINGS.aboutImageUrl,
    aboutImageAlt: settings.aboutImageAlt || DEFAULT_BUSINESS_SETTINGS.aboutImageAlt,
    aboutImagePosition: settings.aboutImagePosition || DEFAULT_BUSINESS_SETTINGS.aboutImagePosition,
    aboutPublished: settings.aboutPublished ?? true,
    aboutPageData:
      settings.aboutPageData && typeof settings.aboutPageData === "object"
        ? (settings.aboutPageData as any)
        : DEFAULT_BUSINESS_SETTINGS.aboutPageData,
    aboutPillars: Array.isArray(settings.aboutPillars)
      ? (settings.aboutPillars as any)
      : DEFAULT_BUSINESS_SETTINGS.aboutPillars,
    leadershipEyebrow:
      settings.leadershipEyebrow || DEFAULT_BUSINESS_SETTINGS.leadershipEyebrow,
    leadershipHeading:
      settings.leadershipHeading || DEFAULT_BUSINESS_SETTINGS.leadershipHeading,
    leadershipSubheading:
      settings.leadershipSubheading ?? DEFAULT_BUSINESS_SETTINGS.leadershipSubheading,
    philosophyEyebrow:
      settings.philosophyEyebrow || DEFAULT_BUSINESS_SETTINGS.philosophyEyebrow,
    philosophyHeading:
      settings.philosophyHeading || DEFAULT_BUSINESS_SETTINGS.philosophyHeading,
    philosophySubheading:
      settings.philosophySubheading ?? DEFAULT_BUSINESS_SETTINGS.philosophySubheading,
    philosophyPillars: Array.isArray(settings.philosophyPillars)
      ? (settings.philosophyPillars as any)
      : DEFAULT_BUSINESS_SETTINGS.philosophyPillars,
    howWeWorkEyebrow:
      settings.howWeWorkEyebrow || DEFAULT_BUSINESS_SETTINGS.howWeWorkEyebrow,
    howWeWorkHeading:
      settings.howWeWorkHeading || DEFAULT_BUSINESS_SETTINGS.howWeWorkHeading,
    howWeWorkSubheading:
      settings.howWeWorkSubheading ?? DEFAULT_BUSINESS_SETTINGS.howWeWorkSubheading,
    howWeWorkSteps: Array.isArray(settings.howWeWorkSteps)
      ? (settings.howWeWorkSteps as any)
      : DEFAULT_BUSINESS_SETTINGS.howWeWorkSteps,
    whatsappEnabled: settings.whatsappEnabled ?? false,
    whatsappUrl: settings.whatsappUrl || "",
    whatsappMessage: settings.whatsappMessage || "",
    whatsappTooltip: settings.whatsappTooltip ?? DEFAULT_BUSINESS_SETTINGS.whatsappTooltip,
  };
}

/**
 * Updates Business Settings and Homepage Hero configuration in PostgreSQL.
 */
export async function updateBusinessSettings(
  formData: Partial<BusinessSettingsData>
): Promise<BusinessSettingsData> {
  if (!prisma) {
    throw new Error("Database client unavailable: cannot update business settings without PostgreSQL connection.");
  }

  const updated = await prisma.businessSettings.upsert({
    where: { id: "default" },
    create: {
      id: "default",
      companyName: formData.companyName || DEFAULT_BUSINESS_SETTINGS.companyName,
      tagline: formData.tagline || DEFAULT_BUSINESS_SETTINGS.tagline,
      phone: formData.phone || DEFAULT_BUSINESS_SETTINGS.phone,
      email: formData.email || DEFAULT_BUSINESS_SETTINGS.email,
      address: formData.address || DEFAULT_BUSINESS_SETTINGS.address,
      consultationUrl: formData.consultationUrl || DEFAULT_BUSINESS_SETTINGS.consultationUrl,
      copyrightNotice: formData.copyrightNotice || DEFAULT_BUSINESS_SETTINGS.copyrightNotice,
      heroHeading: formData.heroHeading || DEFAULT_BUSINESS_SETTINGS.heroHeading,
      heroSubheading: formData.heroSubheading || DEFAULT_BUSINESS_SETTINGS.heroSubheading,
      heroNarrative: formData.heroNarrative !== undefined ? formData.heroNarrative : "",
      heroImageUrl: formData.heroImageUrl || DEFAULT_BUSINESS_SETTINGS.heroImageUrl,
      heroImageAlt: formData.heroImageAlt || DEFAULT_BUSINESS_SETTINGS.heroImageAlt,
      heroImagePosition: formData.heroImagePosition || DEFAULT_BUSINESS_SETTINGS.heroImagePosition,
      heroCtaText: formData.heroCtaText || DEFAULT_BUSINESS_SETTINGS.heroCtaText,
      heroCtaUrl: formData.heroCtaUrl || DEFAULT_BUSINESS_SETTINGS.heroCtaUrl,
      aboutEyebrow: formData.aboutEyebrow || DEFAULT_BUSINESS_SETTINGS.aboutEyebrow,
      aboutHeading: formData.aboutHeading || DEFAULT_BUSINESS_SETTINGS.aboutHeading,
      aboutNarrative:
        formData.aboutNarrative !== undefined
          ? formData.aboutNarrative
          : DEFAULT_BUSINESS_SETTINGS.aboutNarrative,
      aboutClosingStatement:
        formData.aboutClosingStatement !== undefined
          ? formData.aboutClosingStatement
          : DEFAULT_BUSINESS_SETTINGS.aboutClosingStatement,
      aboutCtaText: formData.aboutCtaText || DEFAULT_BUSINESS_SETTINGS.aboutCtaText,
      aboutCtaUrl: formData.aboutCtaUrl || DEFAULT_BUSINESS_SETTINGS.aboutCtaUrl,
      aboutImageUrl: formData.aboutImageUrl || DEFAULT_BUSINESS_SETTINGS.aboutImageUrl,
      aboutImageAlt: formData.aboutImageAlt || DEFAULT_BUSINESS_SETTINGS.aboutImageAlt,
      aboutImagePosition: formData.aboutImagePosition || DEFAULT_BUSINESS_SETTINGS.aboutImagePosition,
      aboutPublished: formData.aboutPublished ?? true,
      aboutPageData: (formData.aboutPageData ?? DEFAULT_BUSINESS_SETTINGS.aboutPageData) as any,
      aboutPillars: (formData.aboutPillars ?? DEFAULT_BUSINESS_SETTINGS.aboutPillars) as any,
      leadershipEyebrow: formData.leadershipEyebrow || DEFAULT_BUSINESS_SETTINGS.leadershipEyebrow,
      leadershipHeading: formData.leadershipHeading || DEFAULT_BUSINESS_SETTINGS.leadershipHeading,
      leadershipSubheading:
        formData.leadershipSubheading ?? DEFAULT_BUSINESS_SETTINGS.leadershipSubheading,
      philosophyEyebrow: formData.philosophyEyebrow || DEFAULT_BUSINESS_SETTINGS.philosophyEyebrow,
      philosophyHeading: formData.philosophyHeading || DEFAULT_BUSINESS_SETTINGS.philosophyHeading,
      philosophySubheading:
        formData.philosophySubheading ?? DEFAULT_BUSINESS_SETTINGS.philosophySubheading,
      philosophyPillars: (formData.philosophyPillars ??
        DEFAULT_BUSINESS_SETTINGS.philosophyPillars) as any,
      howWeWorkEyebrow: formData.howWeWorkEyebrow || DEFAULT_BUSINESS_SETTINGS.howWeWorkEyebrow,
      howWeWorkHeading: formData.howWeWorkHeading || DEFAULT_BUSINESS_SETTINGS.howWeWorkHeading,
      howWeWorkSubheading:
        formData.howWeWorkSubheading ?? DEFAULT_BUSINESS_SETTINGS.howWeWorkSubheading,
      howWeWorkSteps: (formData.howWeWorkSteps ??
        DEFAULT_BUSINESS_SETTINGS.howWeWorkSteps) as any,
      whatsappEnabled: formData.whatsappEnabled ?? false,
      whatsappUrl: formData.whatsappUrl?.trim() || "",
      whatsappMessage: formData.whatsappMessage?.trim() || "",
      whatsappTooltip:
        formData.whatsappTooltip !== undefined
          ? formData.whatsappTooltip.trim()
          : DEFAULT_BUSINESS_SETTINGS.whatsappTooltip,
    },
    update: {
      companyName: formData.companyName,
      tagline: formData.tagline,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      consultationUrl: formData.consultationUrl,
      copyrightNotice: formData.copyrightNotice,
      heroHeading: formData.heroHeading,
      heroSubheading: formData.heroSubheading,
      heroNarrative: formData.heroNarrative !== undefined ? formData.heroNarrative : undefined,
      heroImageUrl: formData.heroImageUrl,
      heroImageAlt: formData.heroImageAlt,
      heroImagePosition: formData.heroImagePosition,
      heroCtaText: formData.heroCtaText,
      heroCtaUrl: formData.heroCtaUrl,
      aboutEyebrow: formData.aboutEyebrow,
      aboutHeading: formData.aboutHeading,
      aboutNarrative: formData.aboutNarrative,
      aboutClosingStatement: formData.aboutClosingStatement,
      aboutCtaText: formData.aboutCtaText,
      aboutCtaUrl: formData.aboutCtaUrl,
      aboutImageUrl: formData.aboutImageUrl,
      aboutImageAlt: formData.aboutImageAlt,
      aboutImagePosition: formData.aboutImagePosition,
      aboutPublished: formData.aboutPublished,
      aboutPageData:
        formData.aboutPageData !== undefined ? (formData.aboutPageData as any) : undefined,
      aboutPillars: formData.aboutPillars !== undefined ? (formData.aboutPillars as any) : undefined,
      leadershipEyebrow: formData.leadershipEyebrow,
      leadershipHeading: formData.leadershipHeading,
      leadershipSubheading: formData.leadershipSubheading,
      philosophyEyebrow: formData.philosophyEyebrow,
      philosophyHeading: formData.philosophyHeading,
      philosophySubheading: formData.philosophySubheading,
      philosophyPillars:
        formData.philosophyPillars !== undefined ? (formData.philosophyPillars as any) : undefined,
      howWeWorkEyebrow: formData.howWeWorkEyebrow,
      howWeWorkHeading: formData.howWeWorkHeading,
      howWeWorkSubheading: formData.howWeWorkSubheading,
      howWeWorkSteps:
        formData.howWeWorkSteps !== undefined ? (formData.howWeWorkSteps as any) : undefined,
      whatsappEnabled: formData.whatsappEnabled,
      whatsappUrl:
        formData.whatsappUrl !== undefined ? formData.whatsappUrl.trim() : undefined,
      whatsappMessage:
        formData.whatsappMessage !== undefined ? formData.whatsappMessage.trim() : undefined,
      whatsappTooltip:
        formData.whatsappTooltip !== undefined ? formData.whatsappTooltip.trim() : undefined,
    },
  });

  await revalidateBusinessSettingsCache();

  return {
    companyName: updated.companyName,
    tagline: updated.tagline,
    phone: updated.phone,
    email: updated.email,
    address: updated.address,
    consultationUrl: updated.consultationUrl,
    copyrightNotice: updated.copyrightNotice,
    heroHeading: updated.heroHeading,
    heroSubheading: updated.heroSubheading,
    heroNarrative: updated.heroNarrative,
    heroImageUrl: updated.heroImageUrl,
    heroImageAlt: updated.heroImageAlt,
    heroImagePosition: updated.heroImagePosition,
    heroCtaText: updated.heroCtaText,
    heroCtaUrl: updated.heroCtaUrl,
    aboutEyebrow: updated.aboutEyebrow,
    aboutHeading: updated.aboutHeading,
    aboutNarrative: updated.aboutNarrative,
    aboutClosingStatement: updated.aboutClosingStatement,
    aboutCtaText: updated.aboutCtaText,
    aboutCtaUrl: updated.aboutCtaUrl,
    aboutImageUrl: updated.aboutImageUrl,
    aboutImageAlt: updated.aboutImageAlt,
    aboutImagePosition: updated.aboutImagePosition,
    aboutPublished: updated.aboutPublished,
    aboutPageData:
      updated.aboutPageData && typeof updated.aboutPageData === "object"
        ? (updated.aboutPageData as any)
        : DEFAULT_BUSINESS_SETTINGS.aboutPageData,
    aboutPillars: Array.isArray(updated.aboutPillars)
      ? (updated.aboutPillars as any)
      : DEFAULT_BUSINESS_SETTINGS.aboutPillars,
    leadershipEyebrow: updated.leadershipEyebrow,
    leadershipHeading: updated.leadershipHeading,
    leadershipSubheading: updated.leadershipSubheading,
    philosophyEyebrow: updated.philosophyEyebrow,
    philosophyHeading: updated.philosophyHeading,
    philosophySubheading: updated.philosophySubheading,
    philosophyPillars: Array.isArray(updated.philosophyPillars)
      ? (updated.philosophyPillars as any)
      : DEFAULT_BUSINESS_SETTINGS.philosophyPillars,
    howWeWorkEyebrow: updated.howWeWorkEyebrow,
    howWeWorkHeading: updated.howWeWorkHeading,
    howWeWorkSubheading: updated.howWeWorkSubheading,
    howWeWorkSteps: Array.isArray(updated.howWeWorkSteps)
      ? (updated.howWeWorkSteps as any)
      : DEFAULT_BUSINESS_SETTINGS.howWeWorkSteps,
    whatsappEnabled: updated.whatsappEnabled,
    whatsappUrl: updated.whatsappUrl,
    whatsappMessage: updated.whatsappMessage,
    whatsappTooltip: updated.whatsappTooltip,
  };
}

import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth/guard";
import { logAuditEvent } from "@/lib/security/audit";
import {
  createHeroSlide,
  getAllHeroSlides,
  getHeroSliderSettings,
  isValidHeroCtaUrl,
} from "@/server/repositories/heroSlideRepository";

export async function GET() {
  const auth = await requireAdminAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const [slides, settings] = await Promise.all([
      getAllHeroSlides(),
      getHeroSliderSettings(),
    ]);
    return NextResponse.json({ slides, settings });
  } catch (err) {
    console.error("GET /api/admin/hero-slides error:", err);
    return NextResponse.json(
      { error: "Failed to load hero slides." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  const ip =
    req.headers.get("x-forwarded-for") ||
    req.headers.get("x-real-ip") ||
    "unknown";

  try {
    const body = await req.json();

    if (!body.headline || !String(body.headline).trim()) {
      return NextResponse.json(
        { error: "Slide headline is required." },
        { status: 400 }
      );
    }

    if (!body.desktopImage || !String(body.desktopImage).trim()) {
      return NextResponse.json(
        { error: "Desktop background image is required." },
        { status: 400 }
      );
    }

    if (body.primaryCtaEnabled) {
      if (!body.primaryCtaLabel?.trim() || !isValidHeroCtaUrl(body.primaryCtaUrl)) {
        return NextResponse.json(
          { error: "Enabled primary CTA requires a valid label and destination URL (starting with /, #, http://, or https://)." },
          { status: 400 }
        );
      }
    }

    if (body.secondaryCtaEnabled) {
      if (!body.secondaryCtaLabel?.trim() || !isValidHeroCtaUrl(body.secondaryCtaUrl)) {
        return NextResponse.json(
          { error: "Enabled secondary CTA requires a valid label and destination URL (starting with /, #, http://, or https://)." },
          { status: 400 }
        );
      }
    }

    const slide = await createHeroSlide(body);

    await logAuditEvent({
      action: "HERO_SLIDE_CREATED",
      entityType: "HERO_SLIDE",
      entityId: slide.id,
      userEmail: auth.session.email,
      ipAddress: ip,
      details: { headline: slide.headline, isPublished: slide.isPublished },
    });

    return NextResponse.json({ success: true, slide }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/hero-slides error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create hero slide." },
      { status: 400 }
    );
  }
}

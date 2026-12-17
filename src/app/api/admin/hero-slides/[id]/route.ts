import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth/guard";
import { logAuditEvent } from "@/lib/security/audit";
import {
  deleteHeroSlide,
  getHeroSlideById,
  isValidHeroCtaUrl,
  updateHeroSlide,
} from "@/server/repositories/heroSlideRepository";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: RouteParams) {
  const auth = await requireAdminAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await params;
  const slide = await getHeroSlideById(id);
  if (!slide) {
    return NextResponse.json({ error: "Hero slide not found." }, { status: 404 });
  }

  return NextResponse.json({ slide });
}

export async function PUT(req: NextRequest, { params }: RouteParams) {
  const auth = await requireAdminAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await params;
  const ip =
    req.headers.get("x-forwarded-for") ||
    req.headers.get("x-real-ip") ||
    "unknown";

  try {
    const body = await req.json();

    if (body.headline !== undefined && !String(body.headline).trim()) {
      return NextResponse.json(
        { error: "Slide headline cannot be empty." },
        { status: 400 }
      );
    }

    if (body.desktopImage !== undefined && !String(body.desktopImage).trim()) {
      return NextResponse.json(
        { error: "Desktop background image cannot be empty." },
        { status: 400 }
      );
    }

    if (body.primaryCtaEnabled === true) {
      if (!body.primaryCtaLabel?.trim() || !isValidHeroCtaUrl(body.primaryCtaUrl)) {
        return NextResponse.json(
          { error: "Enabled primary CTA requires a valid label and destination URL." },
          { status: 400 }
        );
      }
    }

    if (body.secondaryCtaEnabled === true) {
      if (!body.secondaryCtaLabel?.trim() || !isValidHeroCtaUrl(body.secondaryCtaUrl)) {
        return NextResponse.json(
          { error: "Enabled secondary CTA requires a valid label and destination URL." },
          { status: 400 }
        );
      }
    }

    const slide = await updateHeroSlide(id, body);

    await logAuditEvent({
      action: "HERO_SLIDE_UPDATED",
      entityType: "HERO_SLIDE",
      entityId: id,
      userEmail: auth.session.email,
      ipAddress: ip,
      details: { headline: slide.headline, isPublished: slide.isPublished },
    });

    return NextResponse.json({ success: true, slide });
  } catch (err) {
    console.error("PUT /api/admin/hero-slides/[id] error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update hero slide." },
      { status: 400 }
    );
  }
}

export async function DELETE(req: NextRequest, { params }: RouteParams) {
  const auth = await requireAdminAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await params;
  const ip =
    req.headers.get("x-forwarded-for") ||
    req.headers.get("x-real-ip") ||
    "unknown";

  try {
    const existing = await getHeroSlideById(id);
    if (!existing) {
      return NextResponse.json({ error: "Hero slide not found." }, { status: 404 });
    }

    await deleteHeroSlide(id);

    await logAuditEvent({
      action: "HERO_SLIDE_DELETED",
      entityType: "HERO_SLIDE",
      entityId: id,
      userEmail: auth.session.email,
      ipAddress: ip,
      details: { headline: existing.headline },
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/admin/hero-slides/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to delete hero slide." },
      { status: 400 }
    );
  }
}

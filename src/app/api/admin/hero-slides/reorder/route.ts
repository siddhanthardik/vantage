import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth/guard";
import { logAuditEvent } from "@/lib/security/audit";
import { reorderHeroSlides } from "@/server/repositories/heroSlideRepository";

export async function PUT(req: NextRequest) {
  const auth = await requireAdminAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  const ip =
    req.headers.get("x-forwarded-for") ||
    req.headers.get("x-real-ip") ||
    "unknown";

  try {
    const body = await req.json();
    if (!Array.isArray(body.orderedIds) || body.orderedIds.length === 0) {
      return NextResponse.json(
        { error: "orderedIds array is required." },
        { status: 400 }
      );
    }

    await reorderHeroSlides(body.orderedIds);

    await logAuditEvent({
      action: "HERO_SLIDES_REORDERED",
      entityType: "HERO_SLIDE",
      userEmail: auth.session.email,
      ipAddress: ip,
      details: { count: body.orderedIds.length },
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("PUT /api/admin/hero-slides/reorder error:", err);
    return NextResponse.json(
      { error: "Failed to reorder hero slides." },
      { status: 400 }
    );
  }
}

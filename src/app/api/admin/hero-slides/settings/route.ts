import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth/guard";
import { logAuditEvent } from "@/lib/security/audit";
import { updateHeroSliderSettings } from "@/server/repositories/heroSlideRepository";

export async function PUT(req: NextRequest) {
  const auth = await requireAdminAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  const ip =
    req.headers.get("x-forwarded-for") ||
    req.headers.get("x-real-ip") ||
    "unknown";

  try {
    const body = await req.json();
    const settings = await updateHeroSliderSettings({
      heroSliderEnabled: body.heroSliderEnabled,
      heroSliderAutoplay: body.heroSliderAutoplay,
      heroSliderDurationMs:
        body.heroSliderDurationMs !== undefined
          ? Number(body.heroSliderDurationMs)
          : undefined,
    });

    await logAuditEvent({
      action: "HERO_SLIDER_SETTINGS_UPDATED",
      entityType: "BUSINESS_SETTINGS",
      userEmail: auth.session.email,
      ipAddress: ip,
      details: settings,
    });

    return NextResponse.json({ success: true, settings });
  } catch (err) {
    console.error("PUT /api/admin/hero-slides/settings error:", err);
    return NextResponse.json(
      { error: "Failed to update slider settings." },
      { status: 400 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth/guard";
import {
  getAllGalleryCategories,
  createGalleryCategory,
} from "@/server/repositories/galleryRepository";
import { logAuditEvent } from "@/lib/security/audit";

export async function GET() {
  const auth = await requireAdminAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  const categories = await getAllGalleryCategories();
  return NextResponse.json({ categories });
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
    if (!body.name || !String(body.name).trim()) {
      return NextResponse.json(
        { error: "Category name is required." },
        { status: 400 }
      );
    }

    const created = await createGalleryCategory(body);

    await logAuditEvent({
      action: "GALLERY_CATEGORY_CREATED",
      entityType: "GALLERY_CATEGORY",
      entityId: created.id,
      userEmail: auth.session.email,
      ipAddress: ip,
      details: { name: created.name, slug: created.slug },
    });

    return NextResponse.json(
      { success: true, category: created },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to create gallery category." },
      { status: 400 }
    );
  }
}

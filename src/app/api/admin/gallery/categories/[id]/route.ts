import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth/guard";
import {
  updateGalleryCategory,
  deleteGalleryCategory,
} from "@/server/repositories/galleryRepository";
import { logAuditEvent } from "@/lib/security/audit";

interface RouteParams {
  params: Promise<{ id: string }>;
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
    if (body.name !== undefined && !String(body.name).trim()) {
      return NextResponse.json(
        { error: "Category name cannot be empty." },
        { status: 400 }
      );
    }

    const updated = await updateGalleryCategory(id, body);

    await logAuditEvent({
      action: "GALLERY_CATEGORY_UPDATED",
      entityType: "GALLERY_CATEGORY",
      entityId: id,
      userEmail: auth.session.email,
      ipAddress: ip,
      details: { name: updated.name, isActive: updated.isActive },
    });

    return NextResponse.json({ success: true, category: updated });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to update gallery category." },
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
    await deleteGalleryCategory(id);

    await logAuditEvent({
      action: "GALLERY_CATEGORY_DELETED",
      entityType: "GALLERY_CATEGORY",
      entityId: id,
      userEmail: auth.session.email,
      ipAddress: ip,
      details: { categoryId: id },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to delete gallery category." },
      { status: 400 }
    );
  }
}

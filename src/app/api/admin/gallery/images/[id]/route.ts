import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth/guard";
import {
  updateGalleryImage,
  deleteGalleryImage,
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
    if (body.imageUrl !== undefined && !String(body.imageUrl).trim()) {
      return NextResponse.json(
        { error: "Image URL cannot be empty." },
        { status: 400 }
      );
    }
    if (
      body.categoryIds !== undefined &&
      !Array.isArray(body.categoryIds)
    ) {
      return NextResponse.json(
        { error: "categoryIds must be an array." },
        { status: 400 }
      );
    }

    const updated = await updateGalleryImage(id, body);

    await logAuditEvent({
      action: "GALLERY_IMAGE_UPDATED",
      entityType: "GALLERY_IMAGE",
      entityId: id,
      userEmail: auth.session.email,
      ipAddress: ip,
      details: {
        title: updated.title,
        isPublished: updated.isPublished,
      },
    });

    return NextResponse.json({ success: true, image: updated });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to update gallery image." },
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
    await deleteGalleryImage(id);

    await logAuditEvent({
      action: "GALLERY_IMAGE_DELETED",
      entityType: "GALLERY_IMAGE",
      entityId: id,
      userEmail: auth.session.email,
      ipAddress: ip,
      details: { imageId: id },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to delete gallery image." },
      { status: 400 }
    );
  }
}

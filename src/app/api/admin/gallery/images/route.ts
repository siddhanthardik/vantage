import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth/guard";
import {
  getAllGalleryImages,
  createGalleryImage,
} from "@/server/repositories/galleryRepository";
import { logAuditEvent } from "@/lib/security/audit";

export async function GET() {
  const auth = await requireAdminAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  const images = await getAllGalleryImages();
  return NextResponse.json({ images });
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
    if (!body.imageUrl || !String(body.imageUrl).trim()) {
      return NextResponse.json(
        { error: "Image URL is required." },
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

    const created = await createGalleryImage(body);

    await logAuditEvent({
      action: "GALLERY_IMAGE_CREATED",
      entityType: "GALLERY_IMAGE",
      entityId: created.id,
      userEmail: auth.session.email,
      ipAddress: ip,
      details: {
        title: created.title,
        imageUrl: created.imageUrl,
        isPublished: created.isPublished,
      },
    });

    return NextResponse.json({ success: true, image: created }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to create gallery image." },
      { status: 400 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth/guard";
import {
  getTestimonialById,
  updateTestimonial,
  deleteTestimonial,
} from "@/server/repositories/testimonialRepository";
import { logAuditEvent } from "@/lib/security/audit";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: RouteParams) {
  const auth = await requireAdminAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await params;
  const testimonial = await getTestimonialById(id);
  if (!testimonial) {
    return NextResponse.json({ error: "Testimonial not found." }, { status: 404 });
  }
  return NextResponse.json({ testimonial });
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

    if (body.clientName !== undefined && !String(body.clientName).trim()) {
      return NextResponse.json(
        { error: "Client name cannot be empty." },
        { status: 400 }
      );
    }
    if (body.content !== undefined && !String(body.content).trim()) {
      return NextResponse.json(
        { error: "Testimonial content cannot be empty." },
        { status: 400 }
      );
    }
    if (body.rating !== undefined) {
      const rating = Number(body.rating);
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return NextResponse.json(
          { error: "Rating must be a whole number between 1 and 5." },
          { status: 400 }
        );
      }
    }

    const updated = await updateTestimonial(id, body);

    await logAuditEvent({
      action: "TESTIMONIAL_UPDATED",
      entityType: "TESTIMONIAL",
      entityId: id,
      userEmail: auth.session.email,
      ipAddress: ip,
      details: {
        clientName: updated.clientName,
        rating: updated.rating,
        isPublished: updated.isPublished,
      },
    });

    return NextResponse.json({ success: true, testimonial: updated });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to update testimonial." },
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
    const existing = await getTestimonialById(id);
    if (!existing) {
      return NextResponse.json(
        { error: "Testimonial not found." },
        { status: 404 }
      );
    }

    await deleteTestimonial(id);

    await logAuditEvent({
      action: "TESTIMONIAL_DELETED",
      entityType: "TESTIMONIAL",
      entityId: id,
      userEmail: auth.session.email,
      ipAddress: ip,
      details: { clientName: existing.clientName },
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to delete testimonial." },
      { status: 400 }
    );
  }
}

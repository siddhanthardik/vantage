import { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/auth/guard";
import {
  getAllTestimonials,
  createTestimonial,
} from "@/server/repositories/testimonialRepository";
import { logAuditEvent } from "@/lib/security/audit";

export async function GET() {
  const auth = await requireAdminAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  const testimonials = await getAllTestimonials();
  return NextResponse.json({ testimonials });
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

    if (!body.clientName || !String(body.clientName).trim()) {
      return NextResponse.json(
        { error: "Client name is required." },
        { status: 400 }
      );
    }
    if (!body.content || !String(body.content).trim()) {
      return NextResponse.json(
        { error: "Testimonial content is required." },
        { status: 400 }
      );
    }
    const rating = Number(body.rating);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: "Rating must be a whole number between 1 and 5." },
        { status: 400 }
      );
    }

    const created = await createTestimonial(body);

    await logAuditEvent({
      action: "TESTIMONIAL_CREATED",
      entityType: "TESTIMONIAL",
      entityId: created.id,
      userEmail: auth.session.email,
      ipAddress: ip,
      details: {
        clientName: created.clientName,
        rating: created.rating,
        isPublished: created.isPublished,
      },
    });

    return NextResponse.json(
      { success: true, testimonial: created },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to create testimonial." },
      { status: 400 }
    );
  }
}

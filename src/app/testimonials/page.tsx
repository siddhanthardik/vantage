import type { Metadata } from "next";
import CtaBanner from "@/components/ui/CtaBanner";
import TestimonialsClient from "@/components/testimonials/TestimonialsClient";
import { getPublishedTestimonials } from "@/server/repositories/testimonialRepository";

export const metadata: Metadata = {
  title: "Client Testimonials | Vantage Wealth",
  description:
    "Discover what clients say about their experience with Vantage Wealth's integrated financial advisory and wealth management services.",
  alternates: {
    canonical: "/testimonials",
  },
  openGraph: {
    title: "Client Testimonials | Vantage Wealth",
    description:
      "Trust is built through understanding, thoughtful guidance and lasting relationships.",
    url: "/testimonials",
    type: "website",
  },
};

export default async function TestimonialsPage() {
  const testimonials = await getPublishedTestimonials();

  return (
    <div className="bg-[#F7F5F0] min-h-[60vh]">
      <section className="py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TestimonialsClient testimonials={testimonials} />
        </div>
      </section>

      <CtaBanner
        title="Your Financial Journey Deserves Thoughtful Guidance."
        description="Schedule a personal consultation to explore how an integrated approach can support your goals."
        buttonText="Book a Consultation"
        buttonHref="/consultation"
      />
    </div>
  );
}

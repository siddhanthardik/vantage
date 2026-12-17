import type { Metadata } from "next";
import CtaBanner from "@/components/ui/CtaBanner";
import GalleryClient from "@/components/gallery/GalleryClient";
import { getPublishedGalleryData } from "@/server/repositories/galleryRepository";

export const metadata: Metadata = {
  title: "Gallery | Vantage Wealth",
  description:
    "Explore moments, milestones and experiences that reflect our people, our work and our commitment to building lasting financial relationships.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Gallery | Vantage Wealth",
    description:
      "Explore moments, milestones and experiences that reflect Vantage Wealth.",
    url: "/gallery",
    type: "website",
  },
};

export default async function GalleryPage() {
  const { categories, images } = await getPublishedGalleryData();

  return (
    <div className="bg-[#F7F5F0] min-h-[60vh]">
      <section className="py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryClient categories={categories} images={images} />
        </div>
      </section>

      <CtaBanner
        title="Connect With Our Advisory Team"
        description="Schedule a personal consultation to discuss your financial priorities and long-term plans."
        buttonText="Book a Consultation"
        buttonHref="/consultation"
      />
    </div>
  );
}

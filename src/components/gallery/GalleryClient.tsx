"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import type { GalleryCategoryItem, GalleryImageItem } from "@/types/gallery";

interface GalleryClientProps {
  categories: GalleryCategoryItem[];
  images: GalleryImageItem[];
}

export default function GalleryClient({ categories, images }: GalleryClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleCategories = useMemo(() => {
    return categories.filter((cat) =>
      images.some((img) => img.categories.some((c) => c.slug === cat.slug))
    );
  }, [categories, images]);

  const filteredImages = useMemo(() => {
    if (selectedCategory === "all") return images;
    return images.filter((img) =>
      img.categories.some((cat) => cat.slug === selectedCategory)
    );
  }, [images, selectedCategory]);

  const activeImage =
    lightboxIndex !== null && filteredImages[lightboxIndex]
      ? filteredImages[lightboxIndex]
      : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev - 1 + filteredImages.length) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        showPrev();
      } else if (e.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  if (images.length === 0) {
    return (
      <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm px-6 py-10 text-center max-w-xl mx-auto">
        <p className="text-sm sm:text-base font-medium text-[#172B46]">
          No gallery images are published yet.
        </p>
        <p className="text-xs sm:text-sm text-[#172B46]/65 mt-1.5 leading-relaxed">
          Curated photography from Vantage Wealth will appear here once published.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Category Filter Tabs */}
      {visibleCategories.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setLightboxIndex(null);
            }}
            className={`px-4 py-2 rounded-sm text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#172B46] text-[#FFFFFF]"
                : "bg-[#FFFFFF] text-[#172B46]/80 border border-[#E5DFD5] hover:border-[#B08D57] hover:text-[#172B46]"
            }`}
          >
            All ({images.length})
          </button>
          {visibleCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                setSelectedCategory(category.slug);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-sm text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                selectedCategory === category.slug
                  ? "bg-[#172B46] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] text-[#172B46]/80 border border-[#E5DFD5] hover:border-[#B08D57] hover:text-[#172B46]"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      )}

      {/* Editorial Masonry Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
        {filteredImages.map((img, index) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setLightboxIndex(index)}
            className="group break-inside-avoid mb-6 w-full bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm overflow-hidden text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#B08D57] cursor-pointer block"
          >
            <div className="relative w-full overflow-hidden bg-[#F7F5F0]">
              <img
                src={img.imageUrl}
                alt={img.altText || img.title || "Vantage Wealth gallery image"}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-[#172B46]/0 group-hover:bg-[#172B46]/25 transition-colors duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-10 h-10 rounded-full bg-[#FFFFFF]/95 text-[#172B46] flex items-center justify-center shadow-md">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
              {img.categories.length > 0 && (
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  {img.categories.slice(0, 2).map((cat) => (
                    <span
                      key={cat.id}
                      className="px-2.5 py-1 bg-[#172B46]/85 text-[#FFFFFF] text-[10px] font-semibold uppercase tracking-[0.12em] rounded-sm backdrop-blur-xs"
                    >
                      {cat.name}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {(img.title || img.description) && (
              <div className="p-5 space-y-1.5">
                {img.title && (
                  <h3 className="text-base font-semibold text-[#172B46] group-hover:text-[#B08D57] transition-colors line-clamp-1">
                    {img.title}
                  </h3>
                )}
                {img.description && (
                  <p className="text-xs sm:text-sm text-[#172B46]/70 line-clamp-2 leading-relaxed">
                    {img.description}
                  </p>
                )}
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Accessible Full-Size Lightbox Modal */}
      {activeImage && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title || "Gallery image viewer"}
          className="fixed inset-0 z-50 bg-[#0F1E33]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="w-full flex items-center justify-between text-[#FFFFFF] mb-3 px-1">
              <span className="text-xs font-semibold tracking-widest uppercase text-[#B08D57]">
                {lightboxIndex + 1} / {filteredImages.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery viewer"
                className="p-2 rounded-full bg-[#FFFFFF]/10 hover:bg-[#FFFFFF]/20 text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Image Container */}
            <div className="relative w-full flex items-center justify-center bg-[#172B46] rounded-sm overflow-hidden border border-[#FFFFFF]/10">
              {filteredImages.length > 1 && (
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="absolute left-2 sm:left-4 z-10 p-2.5 rounded-full bg-[#172B46]/80 hover:bg-[#B08D57] text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <img
                src={activeImage.imageUrl}
                alt={
                  activeImage.altText ||
                  activeImage.title ||
                  "Vantage Wealth gallery image"
                }
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />

              {filteredImages.length > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="absolute right-2 sm:right-4 z-10 p-2.5 rounded-full bg-[#172B46]/80 hover:bg-[#B08D57] text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Caption */}
            {(activeImage.title || activeImage.description) && (
              <div className="w-full text-center mt-4 space-y-1 px-2">
                {activeImage.title && (
                  <h3 className="text-base sm:text-lg font-semibold text-[#FFFFFF]">
                    {activeImage.title}
                  </h3>
                )}
                {activeImage.description && (
                  <p className="text-xs sm:text-sm text-[#F7F5F0]/80 max-w-2xl mx-auto leading-relaxed">
                    {activeImage.description}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

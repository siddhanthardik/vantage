"use client";

import React, { useMemo, useState } from "react";
import { Quote, Star } from "lucide-react";
import type { TestimonialItem } from "@/types/testimonial";

interface TestimonialsClientProps {
  testimonials: TestimonialItem[];
}

const PAGE_SIZE = 9;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "VW";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function TestimonialsClient({ testimonials }: TestimonialsClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(
        testimonials
          .map((item) => item.category?.trim())
          .filter((cat): cat is string => Boolean(cat))
      )
    );
    return unique;
  }, [testimonials]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return testimonials;
    return testimonials.filter(
      (item) => (item.category?.trim() || "") === selectedCategory
    );
  }, [testimonials, selectedCategory]);

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setVisibleCount(PAGE_SIZE);
  };

  if (testimonials.length === 0) {
    return (
      <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm px-6 py-10 text-center max-w-xl mx-auto">
        <p className="text-sm sm:text-base font-medium text-[#172B46]">
          No client testimonials are published yet.
        </p>
        <p className="text-xs sm:text-sm text-[#172B46]/65 mt-1.5 leading-relaxed">
          Verified client experiences will appear here as they are published.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Optional Category Filters */}
      {categories.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => handleCategoryChange("All")}
            className={`px-4 py-2 rounded-sm text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
              selectedCategory === "All"
                ? "bg-[#172B46] text-[#FFFFFF]"
                : "bg-[#FFFFFF] text-[#172B46]/80 border border-[#E5DFD5] hover:border-[#B08D57] hover:text-[#172B46]"
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 rounded-sm text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                selectedCategory === category
                  ? "bg-[#172B46] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] text-[#172B46]/80 border border-[#E5DFD5] hover:border-[#B08D57] hover:text-[#172B46]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {/* Testimonials Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {displayed.map((item) => {
          const rating = Math.min(5, Math.max(1, Math.round(item.rating)));
          return (
            <article
              key={item.id}
              className={`bg-[#FFFFFF] border rounded-sm p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                item.isFeatured
                  ? "border-[#B08D57]/60 shadow-xs"
                  : "border-[#E5DFD5]"
              }`}
            >
              <div>
                {/* Top row: 5-star rating & optional category */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`Rated ${rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className={`w-4 h-4 ${
                          index < rating
                            ? "fill-[#B08D57] text-[#B08D57]"
                            : "text-[#E5DFD5]"
                        }`}
                      />
                    ))}
                  </div>
                  {item.category && (
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B08D57]">
                      {item.category}
                    </span>
                  )}
                </div>

                {/* Quote Icon */}
                <Quote className="w-6 h-6 text-[#B08D57]/40 mb-3" />

                {/* Testimonial Text */}
                <p className="text-[15px] text-[#172B46]/85 leading-relaxed whitespace-pre-line">
                  {item.content}
                </p>
              </div>

              {/* Client Attribution */}
              <div className="mt-7 pt-5 border-t border-[#E5DFD5]/80 flex items-center gap-3.5">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.clientName}
                    className="w-11 h-11 rounded-full object-cover border border-[#E5DFD5] shrink-0"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-[#172B46] text-[#B08D57] flex items-center justify-center text-xs font-bold tracking-wider shrink-0">
                    {getInitials(item.clientName)}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#172B46] truncate">
                    {item.clientName}
                  </p>
                  {item.designation && (
                    <p className="text-xs text-[#172B46]/65 truncate">
                      {item.designation}
                    </p>
                  )}
                  {item.testimonialDate && (
                    <p className="text-[11px] text-[#172B46]/50 mt-0.5">
                      {item.testimonialDate}
                    </p>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Load More Pagination */}
      {hasMore && (
        <div className="pt-4 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="inline-flex items-center justify-center border border-[#172B46] bg-transparent hover:bg-[#172B46] text-[#172B46] hover:text-[#FFFFFF] px-7 py-3 rounded-sm text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Load More Testimonials
          </button>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import SectionKicker from "@/components/ui/SectionKicker";
import { PhilosophyPillarItem } from "@/types/service";

interface PhilosophySectionProps {
  eyebrow: string;
  heading: string;
  subheading: string;
  pillars: PhilosophyPillarItem[];
}

const DEFAULT_PILLAR_IMAGES: Record<string, string> = {
  PROTECT: "/images/services/wealth-protection-hero.png",
  PERFORM: "/images/home/philosophy-perform.png",
  PRESERVE: "/images/home/philosophy-preserve.png",
};

export default function PhilosophySection({
  eyebrow,
  heading,
  subheading,
  pillars,
}: PhilosophySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative py-16 sm:py-22 bg-[#FAF8F5] border-b border-[#E5DFD5] overflow-hidden"
    >
      {/* Subtle ivory tonal warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.75)_0%,_transparent_65%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
        {/* Centred Section Introduction */}
        <div className="text-center max-w-2xl mx-auto space-y-3.5">
          <SectionKicker align="center" textColor="#B08D57">
            {eyebrow}
          </SectionKicker>

          <h2
            id="philosophy-heading"
            className="text-[32px] sm:text-[36px] lg:text-[40px] font-semibold text-[#172B46] tracking-tight leading-[1.16]"
          >
            {heading}
          </h2>

          {subheading && (
            <p className="text-[15px] sm:text-[16px] text-[#172B46]/75 font-normal leading-relaxed">
              {subheading}
            </p>
          )}
        </div>

        {/* Three Equal-Height Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {pillars.map((pillar, idx) => {
            const keyUpper = (pillar.key || pillar.title || "").toUpperCase();
            const imageSrc =
              pillar.image ||
              DEFAULT_PILLAR_IMAGES[keyUpper] ||
              "/images/services/wealth-protection-hero.png";

            return (
              <article
                key={pillar.key || idx}
                style={{
                  transitionDelay: isVisible ? `${idx * 110}ms` : "0ms",
                }}
                className={`group h-full flex flex-col bg-[#FFFFFF] rounded-lg border border-[#E5DFD5] overflow-hidden shadow-[0_6px_24px_rgba(23,43,70,0.05)] hover:-translate-y-1 hover:border-[#B08D57] hover:shadow-[0_14px_34px_rgba(23,43,70,0.1)] transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                {/* Upper Photographic Area (~38% of card) with Curved Champagne-Gold Transition */}
                <div className="relative w-full h-52 sm:h-56 overflow-hidden bg-[#F7F5F0] shrink-0">
                  <Image
                    src={imageSrc}
                    alt={`${pillar.title} — ${pillar.subtitle}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none"
                  />

                  {/* Subtle Curved Champagne-Gold Transition SVG */}
                  <svg
                    viewBox="0 0 400 44"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute -bottom-px inset-x-0 w-full h-10 sm:h-11 pointer-events-none"
                  >
                    <path
                      d="M0 10 C 110 2, 165 34, 245 28 C 315 22, 355 8, 400 6 L 400 44 L 0 44 Z"
                      fill="#FFFFFF"
                    />
                    <path
                      d="M0 10 C 110 2, 165 34, 245 28 C 315 22, 355 8, 400 6"
                      fill="none"
                      stroke="#C9A975"
                      strokeWidth="2.5"
                      className="group-hover:stroke-[#B08D57] transition-colors duration-300"
                    />
                  </svg>
                </div>

                {/* Card Body */}
                <div className="px-7 pb-7 pt-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <h3 className="text-[24px] sm:text-[26px] font-semibold text-[#172B46] tracking-tight leading-snug">
                      {pillar.title}
                    </h3>

                    <p className="text-[15px] sm:text-[16px] font-medium text-[#B08D57] leading-snug">
                      {pillar.subtitle}
                    </p>

                    <p className="text-[14px] sm:text-[15px] text-[#172B46]/75 font-normal leading-relaxed pt-1">
                      {pillar.description}
                    </p>
                  </div>

                  {pillar.scope && (
                    <div className="pt-4 mt-6 border-t border-[#E5DFD5]">
                      <p className="text-[12px] xl:text-[13px] font-semibold text-[#172B46] tracking-wide whitespace-nowrap">
                        {pillar.scope}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

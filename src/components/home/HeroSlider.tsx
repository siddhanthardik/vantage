"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroSlideItem } from "@/types/heroSlide";

interface HeroSliderProps {
  slides: HeroSlideItem[];
  autoplay: boolean;
  durationMs: number;
}

function getSafeHref(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return trimmed;
    }
  } catch {
    return null;
  }
  return null;
}

function getOverlayClasses(intensity: string): string {
  switch (intensity) {
    case "light":
      return "bg-[#0F1E33]/35 md:bg-gradient-to-r md:from-[#0F1E33]/65 md:via-[#0F1E33]/30 md:to-transparent";
    case "dark":
      return "bg-[#0F1E33]/65 md:bg-gradient-to-r md:from-[#0F1E33]/90 md:via-[#0F1E33]/65 md:to-[#0F1E33]/30";
    case "medium":
    default:
      return "bg-[#0F1E33]/50 md:bg-gradient-to-r md:from-[#0F1E33]/80 md:via-[#0F1E33]/48 md:to-[#0F1E33]/15";
  }
}

function getVerticalPositionClass(position: string): string {
  switch (position) {
    case "top":
      return "items-start pt-12 pb-16 sm:pt-16 sm:pb-20";
    case "bottom":
      return "items-end pt-16 pb-14 sm:pt-20 sm:pb-16";
    case "center":
    default:
      return "items-center py-14 sm:py-16";
  }
}

function getHorizontalAlignmentClasses(alignment: string): {
  wrapper: string;
  ctaRow: string;
} {
  switch (alignment) {
    case "center":
      return {
        wrapper: "mx-auto text-center items-center",
        ctaRow: "justify-center",
      };
    case "right":
      return {
        wrapper: "ml-auto text-left md:text-right md:items-end",
        ctaRow: "md:justify-end",
      };
    case "left":
    default:
      return {
        wrapper: "mr-auto text-left items-start",
        ctaRow: "justify-start",
      };
  }
}

function renderCtaButton(
  label: string,
  href: string,
  style: string,
  newTab: boolean,
  key: string
) {
  const isPrimary = style !== "secondary";
  const className = isPrimary
    ? "inline-flex items-center justify-center gap-2 bg-[#B08D57] hover:bg-[#9B7A46] text-[#FFFFFF] px-6 sm:px-7 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm group"
    : "inline-flex items-center justify-center gap-2 border border-[#FFFFFF]/80 bg-[#172B46]/45 hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#172B46] px-6 sm:px-7 py-3.5 rounded-sm text-xs font-semibold tracking-wider transition-all duration-300 backdrop-blur-xs";

  if (newTab) {
    return (
      <a
        key={key}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        <span>{label}</span>
        {isPrimary && (
          <ArrowRight className="w-4 h-4 text-[#FFFFFF] group-hover:translate-x-1 transition-transform" />
        )}
      </a>
    );
  }

  return (
    <Link key={key} href={href} className={className}>
      <span>{label}</span>
      {isPrimary && (
        <ArrowRight className="w-4 h-4 text-[#FFFFFF] group-hover:translate-x-1 transition-transform" />
      )}
    </Link>
  );
}

export default function HeroSlider({
  slides,
  autoplay,
  durationMs,
}: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const count = slides.length;
  const hasMultiple = count > 1;
  const safeIndex = count > 0 ? activeIndex % count : 0;

  const goToNext = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goToPrev = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);

    const handleVisibility = () => {
      setIsTabHidden(document.visibilityState === "hidden");
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  useEffect(() => {
    if (!hasMultiple || !autoplay || isPaused || isTabHidden || prefersReducedMotion) {
      return;
    }

    const interval = Math.min(15000, Math.max(2000, durationMs || 6000));
    const timer = window.setInterval(goToNext, interval);
    return () => window.clearInterval(timer);
  }, [hasMultiple, autoplay, durationMs, isPaused, isTabHidden, prefersReducedMotion, goToNext]);

  if (count === 0) return null;

  return (
    <section
      aria-roledescription={hasMultiple ? "carousel" : undefined}
      aria-label="Homepage Featured Highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") goToPrev();
        if (e.key === "ArrowRight") goToNext();
      }}
      className="relative w-full min-h-[480px] sm:min-h-[560px] lg:min-h-[640px] xl:min-h-[680px] overflow-hidden bg-[#172B46] border-b border-[#E5DFD5]"
    >
      {slides.map((slide, idx) => {
        const isActive = idx === safeIndex;
        const overlayClass = getOverlayClasses(slide.overlayIntensity);
        const verticalClass = getVerticalPositionClass(slide.textPosition);
        const alignClasses = getHorizontalAlignmentClasses(slide.textAlignment);

        const primaryHref = slide.primaryCtaEnabled
          ? getSafeHref(slide.primaryCtaUrl)
          : null;
        const secondaryHref = slide.secondaryCtaEnabled
          ? getSafeHref(slide.secondaryCtaUrl)
          : null;

        const HeadingTag = isActive ? "h1" : "h2";

        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 w-full h-full flex ${verticalClass} transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
              isActive
                ? "opacity-100 z-10"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Background Photography (Mobile + Desktop) */}
            {slide.mobileImage ? (
              <>
                <div className="md:hidden absolute inset-0">
                  <Image
                    src={slide.mobileImage}
                    alt={slide.imageAlt || slide.headline}
                    fill
                    priority={idx === 0}
                    loading={idx === 0 ? "eager" : "lazy"}
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="hidden md:block absolute inset-0">
                  <Image
                    src={slide.desktopImage}
                    alt={slide.imageAlt || slide.headline}
                    fill
                    priority={idx === 0}
                    loading={idx === 0 ? "eager" : "lazy"}
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                </div>
              </>
            ) : (
              <div className="absolute inset-0">
                <Image
                  src={slide.desktopImage}
                  alt={slide.imageAlt || slide.headline}
                  fill
                  priority={idx === 0}
                  loading={idx === 0 ? "eager" : "lazy"}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
            )}

            {/* Readability Overlay */}
            <div className={`absolute inset-0 pointer-events-none ${overlayClass}`} />

            {/* Content Overlay */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full">
              <div
                className={`max-w-2xl flex flex-col space-y-4 sm:space-y-5 ${alignClasses.wrapper}`}
              >
                {slide.eyebrow && (
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#C9A975]">
                    {slide.eyebrow}
                  </span>
                )}

                <HeadingTag className="text-[30px] sm:text-[42px] lg:text-[50px] font-semibold text-[#FFFFFF] tracking-tight leading-[1.14]">
                  {slide.headline}
                </HeadingTag>

                {slide.description && (
                  <p className="text-[15px] sm:text-[17px] text-[#F7F5F0]/90 font-normal leading-relaxed max-w-xl">
                    {slide.description}
                  </p>
                )}

                {(primaryHref && slide.primaryCtaLabel) ||
                (secondaryHref && slide.secondaryCtaLabel) ? (
                  <div
                    className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 w-full sm:w-auto ${alignClasses.ctaRow}`}
                  >
                    {primaryHref &&
                      slide.primaryCtaLabel &&
                      renderCtaButton(
                        slide.primaryCtaLabel,
                        primaryHref,
                        slide.primaryCtaStyle,
                        slide.primaryCtaNewTab,
                        "primary"
                      )}
                    {secondaryHref &&
                      slide.secondaryCtaLabel &&
                      renderCtaButton(
                        slide.secondaryCtaLabel,
                        secondaryHref,
                        slide.secondaryCtaStyle,
                        slide.secondaryCtaNewTab,
                        "secondary"
                      )}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        );
      })}

      {/* Navigation Arrows & Dots (only when > 1 published slide) */}
      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous slide"
            className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#172B46]/65 hover:bg-[#B08D57] text-[#FFFFFF] items-center justify-center border border-[#FFFFFF]/20 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label="Next slide"
            className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#172B46]/65 hover:bg-[#B08D57] text-[#FFFFFF] items-center justify-center border border-[#FFFFFF]/20 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div
            role="tablist"
            aria-label="Hero slide indicators"
            className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5"
          >
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === safeIndex}
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === safeIndex
                    ? "w-7 bg-[#B08D57]"
                    : "w-2 bg-[#FFFFFF]/55 hover:bg-[#FFFFFF]"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

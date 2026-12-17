"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

export interface WhoWeServeGroup {
  key: string;
  title: string;
  focus: string;
  detail: string;
  imageUrl: string;
  imageAlt: string;
}

interface WhoWeServeGridProps {
  groups: WhoWeServeGroup[];
}

export default function WhoWeServeGrid({ groups }: WhoWeServeGridProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const node = containerRef.current;
    if (!node) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
    >
      {groups.map((group, idx) => (
        <article
          key={group.key}
          style={{ transitionDelay: `${idx * 110}ms` }}
          className={`group bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm overflow-hidden flex flex-col h-full transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-md hover:border-[#B08D57]/70 motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="relative w-full aspect-[4/3] bg-[#FAF8F5] overflow-hidden shrink-0">
            <Image
              src={group.imageUrl}
              alt={group.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>

          <div className="p-6 sm:p-7 flex-1 flex flex-col space-y-2.5">
            <h3 className="text-[19px] sm:text-[20px] font-semibold text-[#172B46] leading-snug">
              {group.title}
            </h3>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B08D57]">
              {group.focus}
            </p>
            <p className="text-[14px] sm:text-[15px] text-[#172B46]/80 font-normal leading-relaxed">
              {group.detail}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

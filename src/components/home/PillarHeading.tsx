"use client";

import React, { useEffect, useRef, useState } from "react";
import { Landmark, ShieldCheck, TrendingUp } from "lucide-react";

export type PillarType = "PROTECT" | "PERFORM" | "PRESERVE";

interface PillarHeadingProps {
  pillar: PillarType;
}

const PILLAR_CONFIG: Record<
  PillarType,
  {
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  PROTECT: {
    label: "PROTECT",
    Icon: ShieldCheck,
  },
  PERFORM: {
    label: "PERFORM",
    Icon: TrendingUp,
  },
  PRESERVE: {
    label: "PRESERVE",
    Icon: Landmark,
  },
};

export default function PillarHeading({ pillar }: PillarHeadingProps) {
  const { label, Icon } = PILLAR_CONFIG[pillar];
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const node = ref.current;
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
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`group flex flex-col items-center text-center transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      }`}
    >
      <div className="inline-flex items-center justify-center gap-3 sm:gap-5 w-full">
        <span
          aria-hidden="true"
          className="hidden sm:block h-[1px] w-14 md:w-24 bg-[#B08D57]/55"
        />
        <div className="inline-flex items-center gap-3 bg-[#FFFFFF] border border-[#E5DFD5] border-t-2 border-t-[#B08D57] px-5 sm:px-7 py-3 rounded-sm shadow-2xs transition-colors duration-300 group-hover:border-[#B08D57]/70">
          <span className="w-9 h-9 rounded-sm bg-[#F7F5F0] border border-[#B08D57]/40 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
            <Icon className="w-5 h-5 text-[#B08D57]" />
          </span>
          <h2 className="text-[20px] sm:text-[24px] font-bold tracking-[0.2em] text-[#172B46] uppercase">
            {label}
          </h2>
        </div>
        <span
          aria-hidden="true"
          className="hidden sm:block h-[1px] w-14 md:w-24 bg-[#B08D57]/55"
        />
      </div>
    </div>
  );
}

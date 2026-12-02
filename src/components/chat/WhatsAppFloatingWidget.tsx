"use client";

import React from "react";
import { buildWhatsAppHref } from "@/lib/whatsapp";

export interface WhatsAppFloatingWidgetProps {
  enabled: boolean;
  url: string;
  message?: string;
  tooltip?: string;
}

/**
 * Official WhatsApp Floating Contact Launcher.
 * Fixed bottom-left across public pages; suppressed when disabled or URL is invalid.
 */
export default function WhatsAppFloatingWidget({
  enabled,
  url,
  message,
  tooltip,
}: WhatsAppFloatingWidgetProps) {
  if (!enabled) return null;

  const href = buildWhatsAppHref(url, message);
  if (!href) return null;

  const cleanTooltip = tooltip?.trim();

  return (
    <div className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-3 sm:bottom-5 sm:left-5 z-40 group">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Vantage Wealth on WhatsApp"
        className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-[0_8px_24px_rgba(37,211,102,0.35)] hover:shadow-[0_10px_28px_rgba(37,211,102,0.45)] transition-all duration-300 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B46]"
      >
        {/* Official WhatsApp glyph */}
        <svg
          viewBox="0 0 32 32"
          className="w-6 h-6 sm:w-7 sm:h-7 fill-current"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.592 4.46 1.716 6.404L3.1 29.052l6.82-1.788A12.74 12.74 0 0 0 16.004 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8zm0 23.432a10.6 10.6 0 0 1-5.408-1.48l-.388-.23-4.048 1.06 1.08-3.944-.252-.404a10.61 10.61 0 0 1-1.624-5.634c0-5.864 4.772-10.636 10.64-10.636 5.864 0 10.636 4.772 10.636 10.636 0 5.864-4.772 10.632-10.636 10.632zm5.832-7.964c-.32-.16-1.892-.932-2.184-1.04-.292-.108-.504-.16-.716.16-.212.32-.824 1.04-1.008 1.252-.184.212-.372.24-.692.08-.32-.16-1.352-.496-2.576-1.588-.952-.848-1.596-1.896-1.784-2.216-.184-.32-.02-.492.14-.652.144-.144.32-.372.48-.56.16-.184.212-.32.32-.532.108-.212.052-.4-.028-.56-.08-.16-.716-1.728-.984-2.364-.256-.62-.52-.536-.716-.544h-.612c-.212 0-.56.08-.852.4-.292.32-1.116 1.092-1.116 2.66s1.144 3.084 1.304 3.296c.16.212 2.252 3.44 5.456 4.824.764.328 1.36.524 1.824.672.764.244 1.46.208 2.008.128.612-.092 1.892-.772 2.16-1.52.268-.744.268-1.384.188-1.52-.08-.132-.292-.212-.612-.372z" />
        </svg>
      </a>

      {cleanTooltip && (
        <span
          role="tooltip"
          className="hidden sm:block pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 whitespace-nowrap rounded-md bg-[#172B46] px-3 py-1.5 text-xs font-medium text-white shadow-md opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200"
        >
          {cleanTooltip}
        </span>
      )}
    </div>
  );
}

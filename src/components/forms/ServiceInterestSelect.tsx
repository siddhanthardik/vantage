"use client";

import React, { useId } from "react";

export interface ServiceSelectOption {
  slug: string;
  title: string;
}

interface ServiceInterestSelectProps {
  services: ServiceSelectOption[];
  value: string;
  onChange: (slug: string) => void;
  required?: boolean;
  id?: string;
  name?: string;
  placeholder?: string;
  disabled?: boolean;
  variant?: "contact" | "consultation";
}

export default function ServiceInterestSelect({
  services,
  value,
  onChange,
  required = true,
  id,
  name = "serviceSlug",
  placeholder = "Select a service",
  disabled = false,
  variant = "contact",
}: ServiceInterestSelectProps) {
  const generatedId = useId();
  const selectId = id || generatedId;

  const labelClass =
    variant === "consultation"
      ? "flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#172B46]"
      : "block text-xs font-semibold text-[#172B46] mb-1.5";

  const selectClass =
    variant === "consultation"
      ? "w-full px-4 py-3 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] focus:bg-[#FFFFFF] rounded-sm transition-colors cursor-pointer disabled:opacity-60"
      : "w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-md transition-colors cursor-pointer disabled:opacity-60";

  return (
    <div className={variant === "consultation" ? "space-y-1.5" : ""}>
      <label htmlFor={selectId} className={labelClass}>
        Service of Interest{required ? " *" : ""}
      </label>
      <select
        id={selectId}
        name={name}
        required={required}
        disabled={disabled || services.length === 0}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={selectClass}
      >
        <option value="">
          {services.length > 0 ? placeholder : "No services currently available"}
        </option>
        {services.map((service) => (
          <option key={service.slug} value={service.slug}>
            {service.title}
          </option>
        ))}
      </select>
    </div>
  );
}

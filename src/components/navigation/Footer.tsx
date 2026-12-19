"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin } from "lucide-react";
import { BusinessSettingsData } from "@/types/service";

interface FooterProps {
  services?: Array<{ title: string; slug: string }>;
  settings?: BusinessSettingsData;
}

export default function Footer({ services = [], settings }: FooterProps) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const currentYear = 2026;

  const businessPhone = settings?.phone || "+91 9820247167";
  const businessEmail = settings?.email || "info@vantagewealth.in";
  const businessAddress = (settings?.address || "Gurugram, India").replace(/\s{2,}/g, " ").trim();

  // Canonical 6 Core Solutions per Vantage Wealth Architecture
  const defaultSolutions = [
    { title: "Insurance & Financial Protection", slug: "risk-management-insurance" },
    { title: "Investment Solutions & Portfolio Review", slug: "investment-solutions" },
    { title: "Tax Planning & Return Filing", slug: "tax-advisory" },
    { title: "Loans & Debt Solutions", slug: "strategic-financing" },
    { title: "Retirement Planning & Income Strategies", slug: "retirement-planning" },
    { title: "Portfolio Review & Monitoring", slug: "ongoing-portfolio-reviews" },
  ];

  const displayServices = services.length > 0 ? services : defaultSolutions;

  return (
    <footer className="bg-[#FFFFFF] text-[#172B46] border-t border-[#E5DFD5]">
      {/* Upper Footer Grid (Matching Corporate Homepage Reference) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 lg:divide-x lg:divide-[#E5DFD5]/60">
          {/* Column 1: Stacked Logo & Brand Statement */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative w-60 sm:w-64 h-24">
                <Image
                  src="/images/vantage-wealth-logo.webp?v=20261219"
                  alt="Vantage Wealth — Protect, Perform, Preserve"
                  fill
                  sizes="(max-width: 640px) 240px, 256px"
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-[14px] text-[#172B46]/80 font-normal leading-relaxed pr-4">
              Integrated financial solutions to help individuals and families protect, perform and preserve their wealth.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4 lg:pl-10">
            <h4 className="text-[18px] font-semibold text-[#172B46]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#172B46]/80 font-normal">
              <li>
                <Link href="/" className="hover:text-[#B08D57] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#B08D57] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-[#B08D57] transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#B08D57] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-[#B08D57] transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#B08D57] transition-colors">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="space-y-4 lg:pl-10">
            <h4 className="text-[18px] font-semibold text-[#172B46]">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-[14px] text-[#172B46]/80 font-normal">
              {displayServices.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="hover:text-[#B08D57] transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Approved Business Details */}
          <div className="space-y-4 lg:pl-10">
            <h4 className="text-[18px] font-semibold text-[#172B46]">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-[14px] text-[#172B46]/85 font-normal">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B08D57] shrink-0" />
                <a href={`tel:${businessPhone.replace(/\s+/g, '')}`} className="hover:text-[#B08D57] transition-colors">
                  {businessPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B08D57] shrink-0" />
                <a href={`mailto:${businessEmail}`} className="hover:text-[#B08D57] transition-colors">
                  {businessEmail}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#B08D57] shrink-0" />
                <span>{businessAddress}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Sub-Bar */}
      <div className="border-t border-[#E5DFD5] py-6 pb-20 sm:pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-[#172B46]/70 gap-4 sm:px-16">
          <div>
            &copy; {currentYear} Vantage Wealth. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#B08D57] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-[#E5DFD5]">|</span>
            <Link href="/terms" className="hover:text-[#B08D57] transition-colors">
              Terms of Use
            </Link>
            <span className="text-[#E5DFD5]">|</span>
            <Link href="/disclaimer" className="hover:text-[#B08D57] transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

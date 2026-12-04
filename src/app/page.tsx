import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Users, Clock, Award } from "lucide-react";
import SectionKicker from "@/components/ui/SectionKicker";
import {
  getPublishedServicesByPillar,
  getBusinessSettings,
  DEFAULT_BUSINESS_SETTINGS,
} from "@/server/repositories/serviceRepository";
import {
  getFounderProfile,
  getPublishedTeamMembers,
  formatExperience,
} from "@/server/repositories/teamRepository";
import { ServiceItem, BusinessSettingsData } from "@/types/service";
import { TeamMemberItem } from "@/types/team";

function getServiceCardImage(service: ServiceItem): string {
  return (
    service.thumbnailImage ||
    service.heroImage ||
    "/images/services/investment-advisory-clean.png"
  );
}

function getServiceCardAlt(service: ServiceItem): string {
  return service.thumbnailAlt || service.heroImageAlt || service.title;
}

async function HomeLeadershipGrid() {
  let members: TeamMemberItem[] = [];

  try {
    const [founder, team] = await Promise.all([
      getFounderProfile(),
      getPublishedTeamMembers(),
    ]);
    members = [
      ...(founder && founder.status === "PUBLISHED" ? [founder] : []),
      ...team,
    ].slice(0, 4);
  } catch (err) {
    console.error("Database connection failure loading leadership team:", err);
    return (
      <div className="text-center py-10 px-6 bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm max-w-xl mx-auto space-y-2">
        <p className="text-sm font-semibold text-[#172B46]">
          Leadership Profiles Currently Unavailable
        </p>
        <p className="text-xs text-[#172B46]/70">
          We are unable to load leadership profiles at this time.
        </p>
      </div>
    );
  }

  if (members.length === 0) {
    return (
      <div className="text-center py-10 px-6 bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm max-w-xl mx-auto space-y-2">
        <p className="text-sm font-semibold text-[#172B46]">
          No Published Leadership Profiles
        </p>
        <p className="text-xs text-[#172B46]/70">
          Publish leadership profiles in Admin &rarr; Team to display them here.
        </p>
      </div>
    );
  }

  // Single published profile (e.g., Founder) uses a balanced editorial 2-column feature
  if (members.length === 1) {
    const leader = members[0];
    const cleanBio = leader.bio
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter((p) => p && p !== "New paragraph content...")
      .slice(0, 2);

    return (
      <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center shadow-2xs">
        <div className="lg:col-span-4 relative w-full h-80 sm:h-96 lg:h-full lg:min-h-[360px] bg-[#F7F5F0] overflow-hidden">
          {leader.photoUrl ? (
            <Image
              src={leader.photoUrl}
              alt={`${leader.name} — ${leader.designation}`}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#B08D57]/40">
              <Users className="w-16 h-16 stroke-1" />
            </div>
          )}
        </div>

        <div className="lg:col-span-8 p-7 sm:p-10 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#B08D57]">
              {leader.designation}
            </span>
            {leader.experienceYears && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#172B46]/75 bg-[#FAF8F5] border border-[#E5DFD5] px-2.5 py-0.5 rounded-xs">
                <Clock className="w-3.5 h-3.5 text-[#B08D57]" />
                {formatExperience(leader.experienceYears)}
              </span>
            )}
            {leader.credentials && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#172B46]/80 bg-[#FAF8F5] border border-[#E5DFD5] px-2.5 py-0.5 rounded-xs">
                <Award className="w-3.5 h-3.5 text-[#B08D57]" />
                {leader.credentials}
              </span>
            )}
          </div>

          <h3 className="text-[24px] sm:text-[28px] font-semibold text-[#172B46] tracking-tight">
            {leader.name}
          </h3>

          <div className="space-y-3 border-l-2 border-[#B08D57] pl-4">
            {cleanBio.map((para, idx) => (
              <p
                key={idx}
                className="text-[15px] text-[#172B46]/80 font-normal leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-5">
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B08D57] hover:text-[#172B46] transition-colors group"
            >
              <span>View Full Profile</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
            {leader.linkedInUrl && (
              <a
                href={leader.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#172B46]/75 hover:text-[#B08D57] transition-colors"
              >
                LinkedIn Profile
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  const gridCols =
    members.length === 2
      ? "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto"
      : members.length === 3
        ? "grid-cols-1 md:grid-cols-3"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={`grid ${gridCols} gap-7`}>
      {members.map((member) => (
        <div
          key={member.id}
          className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#B08D57] hover:shadow-md transition-all duration-300 group"
        >
          <div>
            <div className="relative w-full h-72 bg-[#F7F5F0] overflow-hidden">
              {member.photoUrl ? (
                <Image
                  src={member.photoUrl}
                  alt={`${member.name} — ${member.designation}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top group-hover:scale-103 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#B08D57]/40">
                  <Users className="w-14 h-14 stroke-1" />
                </div>
              )}
            </div>

            <div className="p-6 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#B08D57]">
                  {member.designation}
                </span>
                {member.experienceYears && (
                  <span className="text-[11px] font-medium text-[#172B46]/65">
                    {formatExperience(member.experienceYears)}
                  </span>
                )}
              </div>

              <h3 className="text-[18px] sm:text-[20px] font-semibold text-[#172B46] leading-snug">
                {member.name}
              </h3>

              {member.credentials && (
                <p className="text-xs font-medium text-[#B08D57]">
                  {member.credentials}
                </p>
              )}

              <p className="text-[14px] text-[#172B46]/75 font-normal leading-relaxed line-clamp-4">
                {member.bio.replace(/\n{2,}New paragraph content\.\.\./g, "").trim()}
              </p>
            </div>
          </div>

          <div className="px-6 pb-6 pt-3 border-t border-[#E5DFD5]/60 flex items-center justify-between gap-3">
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B08D57] hover:text-[#172B46] transition-colors"
            >
              <span>View Profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            {member.linkedInUrl && (
              <a
                href={member.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#172B46]/70 hover:text-[#B08D57] transition-colors"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function HomeLeadershipFallback() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="h-96 bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm"
        />
      ))}
    </div>
  );
}

async function HomeServicesGrid() {
  let grouped: {
    PROTECT: ServiceItem[];
    PERFORM: ServiceItem[];
    PRESERVE: ServiceItem[];
  };

  try {
    grouped = await getPublishedServicesByPillar();
  } catch (err) {
    console.error("Database connection failure loading published services:", err);
    return (
      <div className="text-center py-12 px-6 bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm max-w-xl mx-auto space-y-2">
        <p className="text-sm font-semibold text-[#172B46]">
          Services Catalog Currently Unavailable
        </p>
        <p className="text-xs text-[#172B46]/70">
          We are unable to connect to the database to load financial solutions at this time.
        </p>
      </div>
    );
  }

  const totalCount =
    grouped.PROTECT.length + grouped.PERFORM.length + grouped.PRESERVE.length;

  if (totalCount === 0) {
    return (
      <div className="text-center py-12 px-6 bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm max-w-xl mx-auto space-y-2">
        <p className="text-sm font-semibold text-[#172B46]">
          No Published Services Available
        </p>
        <p className="text-xs text-[#172B46]/70">
          There are currently no financial services published in the database.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-14">
      {/* 1. PROTECT */}
      {grouped.PROTECT.length > 0 && (
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B08D57] shrink-0">
              Protect
            </span>
            <div className="h-[1px] bg-[#E5DFD5] flex-1" />
          </div>

          <div className="space-y-6">
            {grouped.PROTECT.map((service) => (
              <Link
                key={service.id || service.slug}
                href={`/services/${service.slug}`}
                className="group grid grid-cols-1 md:grid-cols-12 bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm hover:border-[#B08D57] hover:shadow-md transition-all duration-300 overflow-hidden"
              >
                <div className="md:col-span-6 relative w-full h-60 sm:h-72 md:h-full md:min-h-[280px] bg-[#FAF8F5] overflow-hidden">
                  <Image
                    src={getServiceCardImage(service)}
                    alt={getServiceCardAlt(service)}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="md:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B08D57]">
                    Protect
                  </span>
                  <h3 className="text-[22px] sm:text-[26px] font-semibold text-[#172B46] group-hover:text-[#B08D57] transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-[15px] text-[#172B46]/80 font-normal leading-relaxed">
                    {service.shortDesc}
                  </p>
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B08D57] group-hover:text-[#172B46] transition-colors">
                      <span>Explore Solutions</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 2. PERFORM */}
      {grouped.PERFORM.length > 0 && (
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B08D57] shrink-0">
              Perform
            </span>
            <div className="h-[1px] bg-[#E5DFD5] flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {grouped.PERFORM.map((service) => (
              <Link
                key={service.id || service.slug}
                href={`/services/${service.slug}`}
                className="group bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm hover:border-[#B08D57] hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden h-full"
              >
                <div className="relative w-full aspect-[16/10] bg-[#FAF8F5] overflow-hidden shrink-0">
                  <Image
                    src={getServiceCardImage(service)}
                    alt={getServiceCardAlt(service)}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <h3 className="text-[18px] sm:text-[20px] font-semibold text-[#172B46] group-hover:text-[#B08D57] transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-[14px] text-[#172B46]/75 font-normal leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E5DFD5]/60">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B08D57] group-hover:text-[#172B46] transition-colors">
                      <span>Explore Solutions</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 3. PRESERVE */}
      {grouped.PRESERVE.length > 0 && (
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B08D57] shrink-0">
              Preserve
            </span>
            <div className="h-[1px] bg-[#E5DFD5] flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {grouped.PRESERVE.map((service) => (
              <Link
                key={service.id || service.slug}
                href={`/services/${service.slug}`}
                className="group bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm hover:border-[#B08D57] hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden h-full"
              >
                <div className="relative w-full aspect-[16/9] bg-[#FAF8F5] overflow-hidden shrink-0">
                  <Image
                    src={getServiceCardImage(service)}
                    alt={getServiceCardAlt(service)}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <h3 className="text-[20px] sm:text-[22px] font-semibold text-[#172B46] group-hover:text-[#B08D57] transition-colors leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-[14px] sm:text-[15px] text-[#172B46]/75 font-normal leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E5DFD5]/60">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B08D57] group-hover:text-[#172B46] transition-colors">
                      <span>Explore Solutions</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="text-center pt-2">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] px-7 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm group"
        >
          <span>Explore All Our Services</span>
          <ArrowRight className="w-4 h-4 text-[#C9A975] group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}

function HomeServicesFallback() {
  return (
    <div className="space-y-12 animate-pulse">
      <div className="h-64 bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-80 bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm" />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {[1, 2].map((i) => (
          <div key={i} className="h-80 bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm" />
        ))}
      </div>
    </div>
  );
}

export default async function HomePage() {
  let settings: BusinessSettingsData = DEFAULT_BUSINESS_SETTINGS;
  try {
    settings = await getBusinessSettings();
  } catch (err) {
    console.error("Database connection failure loading business settings on homepage:", err);
  }

  // Section 1: Hero
  const heroHeading =
    settings.heroHeading ||
    DEFAULT_BUSINESS_SETTINGS.heroHeading ||
    "A Clearer Perspective on Your Wealth.";
  const heroSubheading =
    settings.heroSubheading ||
    DEFAULT_BUSINESS_SETTINGS.heroSubheading ||
    "Integrated financial solutions to help you grow, protect and preserve your wealth.";
  const heroNarrative = settings.heroNarrative ?? "";
  const narrativeParagraphs = heroNarrative
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  const heroImageUrl =
    settings.heroImageUrl ||
    DEFAULT_BUSINESS_SETTINGS.heroImageUrl ||
    "/images/home/hero-advisory.png";
  const heroImageAlt =
    settings.heroImageAlt ||
    DEFAULT_BUSINESS_SETTINGS.heroImageAlt ||
    "Vantage Wealth Senior Advisory Counsel";
  const heroImagePosition =
    settings.heroImagePosition ||
    DEFAULT_BUSINESS_SETTINGS.heroImagePosition ||
    "object-center";
  const heroCtaText =
    settings.heroCtaText || DEFAULT_BUSINESS_SETTINGS.heroCtaText || "Book a Consultation";
  const heroCtaUrl =
    settings.heroCtaUrl || DEFAULT_BUSINESS_SETTINGS.heroCtaUrl || "/consultation";

  // Section 2: About Vantage Wealth
  const aboutEyebrow =
    settings.aboutEyebrow || DEFAULT_BUSINESS_SETTINGS.aboutEyebrow || "ABOUT VANTAGE WEALTH";
  const aboutHeading =
    settings.aboutHeading ||
    DEFAULT_BUSINESS_SETTINGS.aboutHeading ||
    "A More Thoughtful Approach to Managing Your Wealth.";
  const aboutNarrative =
    settings.aboutNarrative ?? DEFAULT_BUSINESS_SETTINGS.aboutNarrative ?? "";
  const aboutParagraphs = aboutNarrative
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  const aboutClosingStatement =
    settings.aboutClosingStatement ??
    DEFAULT_BUSINESS_SETTINGS.aboutClosingStatement ??
    "";
  const aboutPillars =
    settings.aboutPillars && settings.aboutPillars.length > 0
      ? settings.aboutPillars
      : DEFAULT_BUSINESS_SETTINGS.aboutPillars || [];
  const aboutCtaText =
    settings.aboutCtaText ||
    DEFAULT_BUSINESS_SETTINGS.aboutCtaText ||
    "DISCOVER VANTAGE WEALTH";
  const aboutCtaUrl =
    settings.aboutCtaUrl || DEFAULT_BUSINESS_SETTINGS.aboutCtaUrl || "/about";
  const aboutImageUrl =
    settings.aboutImageUrl ||
    DEFAULT_BUSINESS_SETTINGS.aboutImageUrl ||
    "/images/about/vantage-headquarters.png";
  const aboutImageAlt =
    settings.aboutImageAlt ||
    DEFAULT_BUSINESS_SETTINGS.aboutImageAlt ||
    "Vantage Wealth Advisory Office";
  const aboutImagePosition =
    settings.aboutImagePosition ||
    DEFAULT_BUSINESS_SETTINGS.aboutImagePosition ||
    "object-center";

  // Section 3: Our Leadership Team
  const leadershipEyebrow =
    settings.leadershipEyebrow ||
    DEFAULT_BUSINESS_SETTINGS.leadershipEyebrow ||
    "OUR LEADERSHIP TEAM";
  const leadershipHeading =
    settings.leadershipHeading ||
    DEFAULT_BUSINESS_SETTINGS.leadershipHeading ||
    "Experienced Professionals Guiding Your Wealth.";
  const leadershipSubheading =
    settings.leadershipSubheading ||
    DEFAULT_BUSINESS_SETTINGS.leadershipSubheading ||
    "";

  // Section 4: Our Philosophy
  const philosophyEyebrow =
    settings.philosophyEyebrow ||
    DEFAULT_BUSINESS_SETTINGS.philosophyEyebrow ||
    "OUR PHILOSOPHY";
  const philosophyHeading =
    settings.philosophyHeading ||
    DEFAULT_BUSINESS_SETTINGS.philosophyHeading ||
    "Protect. Perform. Preserve.";
  const philosophySubheading =
    settings.philosophySubheading ||
    DEFAULT_BUSINESS_SETTINGS.philosophySubheading ||
    "";
  const philosophyPillars =
    settings.philosophyPillars && settings.philosophyPillars.length > 0
      ? settings.philosophyPillars
      : DEFAULT_BUSINESS_SETTINGS.philosophyPillars || [];

  // Section 6: How We Work
  const howWeWorkEyebrow =
    settings.howWeWorkEyebrow ||
    DEFAULT_BUSINESS_SETTINGS.howWeWorkEyebrow ||
    "HOW WE WORK";
  const howWeWorkHeading =
    settings.howWeWorkHeading ||
    DEFAULT_BUSINESS_SETTINGS.howWeWorkHeading ||
    "A Considered Process Around Your Goals.";
  const howWeWorkSubheading =
    settings.howWeWorkSubheading ||
    DEFAULT_BUSINESS_SETTINGS.howWeWorkSubheading ||
    "";
  const howWeWorkSteps =
    settings.howWeWorkSteps && settings.howWeWorkSteps.length > 0
      ? settings.howWeWorkSteps
      : DEFAULT_BUSINESS_SETTINGS.howWeWorkSteps || [];

  return (
    <div className="relative bg-[#F7F5F0] overflow-x-hidden font-sans">
      {/* SECTION 1 — HOME / HERO */}
      <section className="relative w-full bg-[#F7F5F0] border-b border-[#E5DFD5] overflow-hidden min-h-[500px] lg:min-h-[580px] flex items-center">
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[55%] h-full pointer-events-none">
          <Image
            src={heroImageUrl}
            alt={heroImageAlt}
            fill
            priority
            sizes="55vw"
            className={`object-cover ${heroImagePosition}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7F5F0] via-[#F7F5F0]/80 via-35% to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#F7F5F0] to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#F7F5F0] to-transparent pointer-events-none" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20 w-full z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6 lg:pr-6">
              <h1 className="text-[36px] sm:text-[44px] lg:text-[48px] font-semibold text-[#172B46] tracking-tight leading-[1.15]">
                {heroHeading}
              </h1>

              <div className="space-y-3 max-w-xl">
                <p className="text-[17px] sm:text-[19px] text-[#172B46] font-medium leading-snug">
                  {heroSubheading}
                </p>

                {narrativeParagraphs.length > 0 &&
                  narrativeParagraphs.map((para, i) => (
                    <p
                      key={i}
                      className="text-[15px] sm:text-[16px] text-[#172B46]/80 font-normal leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  href={heroCtaUrl}
                  className="inline-flex items-center justify-center gap-2 bg-[#172B46] text-[#FFFFFF] hover:bg-[#B08D57] px-7 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm group"
                >
                  <span>{heroCtaText}</span>
                  <ArrowRight className="w-4 h-4 text-[#C9A975] group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="#philosophy"
                  className="inline-flex items-center justify-center gap-2 border border-[#172B46] bg-transparent hover:bg-[#172B46] text-[#172B46] hover:text-[#FFFFFF] px-7 py-3.5 rounded-sm text-xs font-semibold tracking-wider transition-all duration-300"
                >
                  Explore Our Approach
                </Link>
              </div>
            </div>

            <div className="block lg:hidden w-full pt-4">
              <div className="relative w-full h-[280px] sm:h-[380px] overflow-hidden rounded-sm border border-[#E5DFD5]">
                <Image
                  src={heroImageUrl}
                  alt={heroImageAlt}
                  fill
                  priority
                  sizes="100vw"
                  className={`object-cover ${heroImagePosition}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#F7F5F0] via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#F7F5F0] via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — ABOUT VANTAGE WEALTH */}
      <section
        id="about"
        aria-labelledby="about-vantage-heading"
        className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionKicker linePosition="left" textColor="#B08D57">
                {aboutEyebrow}
              </SectionKicker>

              <h2
                id="about-vantage-heading"
                className="text-[28px] sm:text-[32px] lg:text-[34px] font-semibold text-[#172B46] tracking-tight leading-[1.2]"
              >
                {aboutHeading}
              </h2>

              {aboutParagraphs.length > 0 && (
                <div className="space-y-4">
                  {aboutParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-[15px] sm:text-[16px] text-[#172B46]/80 font-normal leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              )}

              {aboutClosingStatement && (
                <p className="border-l-2 border-[#B08D57] pl-4 py-0.5 text-[15px] sm:text-[16px] font-medium text-[#172B46] leading-relaxed">
                  {aboutClosingStatement}
                </p>
              )}

              <div className="pt-2">
                <Link
                  href={aboutCtaUrl}
                  className="inline-flex items-center gap-2 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] px-7 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm group"
                >
                  <span>{aboutCtaText}</span>
                  <ArrowRight className="w-4 h-4 text-[#C9A975] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full h-[300px] sm:h-[380px] lg:h-[420px] rounded-sm overflow-hidden border border-[#E5DFD5] bg-[#FAF8F5] shadow-sm">
                <Image
                  src={aboutImageUrl}
                  alt={aboutImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className={`object-cover ${aboutImagePosition}`}
                />
              </div>
            </div>
          </div>

          {aboutPillars.length > 0 && (
            <div className="border-t border-[#E5DFD5] pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {aboutPillars.map((pillar, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="w-8 h-[2px] bg-[#B08D57]" />
                  <h3 className="text-[16px] font-semibold text-[#172B46]">
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] text-[#172B46]/75 font-normal leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3 — OUR LEADERSHIP TEAM */}
      <section
        id="leadership"
        aria-labelledby="leadership-heading"
        className="py-16 sm:py-20 bg-[#FAF8F5] border-b border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <SectionKicker linePosition="left" textColor="#B08D57">
                {leadershipEyebrow}
              </SectionKicker>

              <h2
                id="leadership-heading"
                className="text-[28px] sm:text-[32px] lg:text-[34px] font-semibold text-[#172B46] tracking-tight leading-[1.2]"
              >
                {leadershipHeading}
              </h2>

              {leadershipSubheading && (
                <p className="text-[15px] sm:text-[16px] text-[#172B46]/80 font-normal leading-relaxed">
                  {leadershipSubheading}
                </p>
              )}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 border border-[#172B46] bg-[#FFFFFF] hover:bg-[#172B46] text-[#172B46] hover:text-[#FFFFFF] px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Meet Our Full Team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <Suspense fallback={<HomeLeadershipFallback />}>
            <HomeLeadershipGrid />
          </Suspense>
        </div>
      </section>

      {/* SECTION 4 — OUR PHILOSOPHY (3P) */}
      <section
        id="philosophy"
        aria-labelledby="philosophy-heading"
        className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <SectionKicker align="center" textColor="#B08D57">
              {philosophyEyebrow}
            </SectionKicker>

            <h2
              id="philosophy-heading"
              className="text-[28px] sm:text-[32px] lg:text-[34px] font-semibold text-[#172B46] tracking-tight leading-[1.2]"
            >
              {philosophyHeading}
            </h2>

            {philosophySubheading && (
              <p className="text-[16px] text-[#172B46]/80 font-normal leading-relaxed">
                {philosophySubheading}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {philosophyPillars.map((pillar, idx) => (
              <div
                key={pillar.key || idx}
                className="bg-[#FAF8F5] border border-[#E5DFD5] border-t-2 border-t-[#B08D57] rounded-sm p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B08D57]">
                    0{idx + 1} &mdash; {pillar.title}
                  </span>
                  <h3 className="text-[20px] sm:text-[22px] font-semibold text-[#172B46] leading-snug">
                    {pillar.subtitle}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] text-[#172B46]/75 font-normal leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                {pillar.scope && (
                  <div className="pt-4 border-t border-[#E5DFD5] text-xs font-semibold text-[#172B46]/80 tracking-wide">
                    {pillar.scope}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] px-7 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all shadow-sm group"
            >
              <span>Explore Our Financial Solutions</span>
              <ArrowRight className="w-4 h-4 text-[#C9A975] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5 — OUR FINANCIAL SOLUTIONS */}
      <section
        id="solutions"
        aria-labelledby="solutions-heading"
        className="py-16 sm:py-20 bg-[#F7F5F0] border-b border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
            <SectionKicker align="center" textColor="#B08D57">
              OUR FINANCIAL SOLUTIONS
            </SectionKicker>

            <h2
              id="solutions-heading"
              className="text-[28px] sm:text-[32px] lg:text-[34px] font-semibold text-[#172B46] tracking-tight leading-[1.2]"
            >
              Solutions That Work Together.
            </h2>

            <p className="text-[16px] text-[#172B46]/80 font-normal max-w-2xl mx-auto leading-relaxed">
              Explore our services through the three pillars of your financial well-being.
            </p>
          </div>

          <Suspense fallback={<HomeServicesFallback />}>
            <HomeServicesGrid />
          </Suspense>
        </div>
      </section>

      {/* SECTION 6 — HOW WE WORK */}
      <section
        id="how-we-work"
        aria-labelledby="how-we-work-heading"
        className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <SectionKicker linePosition="left" textColor="#B08D57">
              {howWeWorkEyebrow}
            </SectionKicker>

            <h2
              id="how-we-work-heading"
              className="text-[28px] sm:text-[32px] lg:text-[34px] font-semibold text-[#172B46] tracking-tight leading-[1.2]"
            >
              {howWeWorkHeading}
            </h2>

            {howWeWorkSubheading && (
              <p className="text-[15px] sm:text-[16px] text-[#172B46]/80 font-normal leading-relaxed">
                {howWeWorkSubheading}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {howWeWorkSteps.map((stage, idx) => (
              <div
                key={idx}
                className="border-t-2 border-[#B08D57] pt-5 space-y-3"
              >
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-semibold text-[#B08D57] tracking-tight">
                    {stage.step}
                  </span>
                </div>
                <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-[#172B46]">
                  {stage.title}
                </h3>
                <p className="text-[14px] sm:text-[15px] text-[#172B46]/75 font-normal leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] px-7 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm group"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#C9A975] group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight, Users, Clock, Award, Mail } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/icons";
import SectionKicker from "@/components/ui/SectionKicker";
import {
  getBusinessSettings,
  DEFAULT_BUSINESS_SETTINGS,
} from "@/server/repositories/serviceRepository";
import {
  getFounderProfile,
  getPublishedTeamMembers,
  getPublishedMentors,
  formatExperience,
} from "@/server/repositories/teamRepository";
import { AboutPageContentData, BusinessSettingsData } from "@/types/service";
import { TeamMemberItem } from "@/types/team";

export const metadata: Metadata = {
  title: "About Us | Vantage Wealth",
  description:
    "Discover Vantage Wealth: an Indian wealth advisory firm built on financial discipline, clarity, and enduring client relationships.",
};

function splitParagraphs(text?: string | null): string[] {
  if (!text) return [];
  return text
    .replace(/\\n\\n/g, "\n\n")
    .replace(/\\n/g, "\n")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p && p !== "New paragraph content...");
}

async function LeadershipAndMentorsContent({
  mentorsHeading,
  mentorsSubheading,
}: {
  mentorsHeading: string;
  mentorsSubheading: string;
}) {
  let leaders: TeamMemberItem[] = [];
  let mentors: TeamMemberItem[] = [];

  try {
    const [founder, teamMembers, mentorRecords] = await Promise.all([
      getFounderProfile(),
      getPublishedTeamMembers(),
      getPublishedMentors(),
    ]);

    leaders = [
      ...(founder && founder.status === "PUBLISHED" ? [founder] : []),
      ...teamMembers,
    ].slice(0, 4);

    mentors = mentorRecords;
  } catch (err) {
    console.error("Failed to fetch leadership/mentors from PostgreSQL:", err);
  }

  const leaderGridCols =
    leaders.length === 1
      ? ""
      : leaders.length === 2
        ? "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto"
        : leaders.length === 3
          ? "grid-cols-1 md:grid-cols-3"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={mentors.length > 0 ? "space-y-16" : ""}>
      {/* 4 Senior Leadership Profiles */}
      {leaders.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-8 text-center max-w-2xl mx-auto space-y-2">
          <p className="text-sm font-semibold text-[#172B46]">
            No Published Leadership Profiles
          </p>
          <p className="text-xs text-[#172B46]/70">
            Publish leadership profiles in Admin &rarr; Team to display them here.
          </p>
        </div>
      ) : leaders.length === 1 ? (
        (() => {
          const leader = leaders[0];
          const bioParagraphs = splitParagraphs(leader.bio);
          return (
            <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center shadow-2xs">
              <div className="lg:col-span-4 relative w-full h-80 sm:h-96 lg:h-full lg:min-h-[380px] bg-[#FAF8F5] overflow-hidden">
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
                  {bioParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-[15px] text-[#172B46]/80 font-normal leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {(leader.linkedInUrl || leader.email) && (
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    {leader.linkedInUrl && (
                      <a
                        href={leader.linkedInUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-[#E5DFD5] bg-[#FAF8F5] hover:border-[#B08D57] text-[#172B46] px-4 py-2 rounded-sm text-xs font-semibold transition-colors"
                      >
                        <LinkedinIcon className="w-3.5 h-3.5 text-[#0A66C2]" />
                        <span>LinkedIn Profile</span>
                      </a>
                    )}
                    {leader.email && (
                      <a
                        href={`mailto:${leader.email}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#172B46]/75 hover:text-[#B08D57] transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#B08D57]" />
                        <span>{leader.email}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })()
      ) : (
        <div className={`grid ${leaderGridCols} gap-7`}>
          {leaders.map((leader) => (
            <div
              key={leader.id}
              className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#B08D57] hover:shadow-md transition-all duration-300 group"
            >
              <div>
                <div className="relative w-full h-72 bg-[#FAF8F5] overflow-hidden">
                  {leader.photoUrl ? (
                    <Image
                      src={leader.photoUrl}
                      alt={`${leader.name} — ${leader.designation}`}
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
                      {leader.designation}
                    </span>
                    {leader.experienceYears && (
                      <span className="text-[11px] font-medium text-[#172B46]/65">
                        {formatExperience(leader.experienceYears)}
                      </span>
                    )}
                  </div>

                  <h3 className="text-[18px] sm:text-[20px] font-semibold text-[#172B46] leading-snug">
                    {leader.name}
                  </h3>

                  {leader.credentials && (
                    <p className="text-xs font-medium text-[#B08D57]">
                      {leader.credentials}
                    </p>
                  )}

                  <p className="text-[14px] text-[#172B46]/75 font-normal leading-relaxed">
                    {splitParagraphs(leader.bio)[0] || ""}
                  </p>
                </div>
              </div>

              {(leader.linkedInUrl || leader.email) && (
                <div className="px-6 pb-5 pt-3 border-t border-[#E5DFD5]/60 flex items-center justify-between gap-3">
                  {leader.linkedInUrl && (
                    <a
                      href={leader.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#172B46]/80 hover:text-[#B08D57] transition-colors"
                    >
                      <LinkedinIcon className="w-3.5 h-3.5 text-[#0A66C2]" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                  {leader.email && (
                    <a
                      href={`mailto:${leader.email}`}
                      className="inline-flex items-center gap-1 text-xs text-[#172B46]/70 hover:text-[#B08D57] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#B08D57]" />
                      <span>Email</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Separate Mentors Subsection — rendered only when >= 1 published mentor exists */}
      {mentors.length > 0 && (
        <div className="border-t border-[#E5DFD5] pt-14 space-y-8">
          <div className="space-y-2">
            <SectionKicker linePosition="left" textColor="#B08D57">
              MENTORSHIP &amp; COUNSEL
            </SectionKicker>
            <h3 className="text-[24px] sm:text-[28px] font-semibold text-[#172B46] tracking-tight">
              {mentorsHeading}
            </h3>
            {mentorsSubheading && (
              <p className="text-[15px] text-[#172B46]/75 font-normal leading-relaxed max-w-3xl">
                {mentorsSubheading}
              </p>
            )}
          </div>

          <div
            className={`grid gap-7 ${
              mentors.length === 1
                ? "grid-cols-1 max-w-2xl"
                : mentors.length === 2
                  ? "grid-cols-1 md:grid-cols-2"
                  : "grid-cols-1 md:grid-cols-3"
            }`}
          >
            {mentors.map((mentor) => (
              <div
                key={mentor.id}
                className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-6 sm:p-7 flex flex-col sm:flex-row gap-6 items-start hover:border-[#B08D57] transition-colors"
              >
                <div className="relative w-24 h-28 sm:w-28 sm:h-32 shrink-0 rounded-sm overflow-hidden bg-[#FAF8F5] border border-[#E5DFD5]">
                  {mentor.photoUrl ? (
                    <Image
                      src={mentor.photoUrl}
                      alt={`${mentor.name} — ${mentor.designation}`}
                      fill
                      sizes="112px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#B08D57]/40">
                      <Users className="w-8 h-8 stroke-1" />
                    </div>
                  )}
                </div>

                <div className="space-y-2 flex-1">
                  <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#B08D57] block">
                    {mentor.designation}
                  </span>
                  <h4 className="text-[18px] font-semibold text-[#172B46]">
                    {mentor.name}
                  </h4>
                  {(mentor.experienceYears || mentor.credentials) && (
                    <p className="text-xs font-medium text-[#172B46]/65">
                      {[
                        mentor.experienceYears
                          ? formatExperience(mentor.experienceYears)
                          : null,
                        mentor.credentials,
                      ]
                        .filter(Boolean)
                        .join(" • ")}
                    </p>
                  )}
                  <p className="text-[14px] text-[#172B46]/75 font-normal leading-relaxed">
                    {splitParagraphs(mentor.bio)[0] || ""}
                  </p>
                  {mentor.linkedInUrl && (
                    <a
                      href={mentor.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#172B46]/80 hover:text-[#B08D57] transition-colors"
                    >
                      <LinkedinIcon className="w-3.5 h-3.5 text-[#0A66C2]" />
                      <span>LinkedIn Profile</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function LeadershipFallback() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="h-80 bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm"
        />
      ))}
    </div>
  );
}

export default async function AboutPage() {
  let settings: BusinessSettingsData = DEFAULT_BUSINESS_SETTINGS;
  try {
    settings = await getBusinessSettings();
  } catch (err) {
    console.error("Failed to fetch BusinessSettings on /about:", err);
  }

  const aboutPage: AboutPageContentData =
    settings.aboutPageData || DEFAULT_BUSINESS_SETTINGS.aboutPageData!;

  const section1Paragraphs = splitParagraphs(aboutPage.section1Body);
  const section2Paragraphs = splitParagraphs(aboutPage.section2Body);
  const section3Paragraphs = splitParagraphs(aboutPage.section3Body);
  const section4Paragraphs = splitParagraphs(aboutPage.section4Body);
  const section5IntroParagraphs = splitParagraphs(aboutPage.section5Intro);

  const howWeWorkSteps =
    settings.howWeWorkSteps && settings.howWeWorkSteps.length > 0
      ? settings.howWeWorkSteps
      : DEFAULT_BUSINESS_SETTINGS.howWeWorkSteps || [];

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

  return (
    <div className="relative bg-[#FFFFFF] overflow-x-hidden font-sans">
      {/* SECTION 1 — ABOUT VANTAGE WEALTH */}
      <section
        id="about-vantage-wealth"
        className="relative w-full bg-[#F7F5F0] border-b border-[#E5DFD5] pt-6 pb-16 sm:pb-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <nav className="flex items-center gap-2 text-xs text-[#172B46]/60 font-medium">
            <Link href="/" className="hover:text-[#B08D57] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#B08D57]" />
            <span className="text-[#172B46] font-semibold">About Us</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionKicker linePosition="left" textColor="#B08D57">
                OUR STORY &amp; PURPOSE
              </SectionKicker>

              <h1 className="text-[36px] sm:text-[42px] lg:text-[48px] font-semibold text-[#172B46] tracking-tight leading-[1.14]">
                {aboutPage.section1Heading}
              </h1>

              <p className="text-[18px] sm:text-[20px] font-medium text-[#B08D57] leading-snug">
                {aboutPage.section1Subheading}
              </p>

              <div className="space-y-4">
                {section1Paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] sm:text-[16px] text-[#172B46]/80 font-normal leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>

              {settings.aboutClosingStatement && (
                <p className="border-l-2 border-[#B08D57] pl-4 py-0.5 text-[15px] font-medium text-[#172B46] leading-relaxed">
                  {settings.aboutClosingStatement}
                </p>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  href="/consultation"
                  className="inline-flex items-center justify-center gap-2 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] px-7 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm group"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-4 h-4 text-[#C9A975] group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/philosophy"
                  className="inline-flex items-center justify-center gap-2 border border-[#172B46] bg-transparent hover:bg-[#172B46] text-[#172B46] hover:text-[#FFFFFF] px-7 py-3.5 rounded-sm text-xs font-semibold tracking-wider transition-all duration-300"
                >
                  Explore Our 3P Philosophy
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[450px] rounded-sm overflow-hidden shadow-lg border border-[#E5DFD5] bg-[#FFFFFF]">
                <Image
                  src={aboutImageUrl}
                  alt={aboutImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  className={`object-cover ${aboutImagePosition}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — WHO WE SERVE */}
      <section
        id="who-we-serve"
        className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-4">
              <SectionKicker linePosition="left" textColor="#B08D57">
                CLIENT PARTNERSHIPS
              </SectionKicker>
              <h2 className="text-[28px] sm:text-[32px] lg:text-[34px] font-semibold text-[#172B46] tracking-tight leading-[1.2]">
                {aboutPage.section2Heading}
              </h2>
              <p className="text-[17px] font-medium text-[#B08D57] leading-snug">
                {aboutPage.section2Subheading}
              </p>
              <div className="space-y-4 pt-1">
                {section2Paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] sm:text-[16px] text-[#172B46]/80 font-normal leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Editorial Life-Stage Progression */}
            <div className="lg:col-span-7 divide-y divide-[#E5DFD5] border-y border-[#E5DFD5]">
              {[
                {
                  stage: "01",
                  title: "Young Professionals",
                  focus: "Building Financial Foundations",
                  detail:
                    "Structuring savings habits, risk protection, and early goal-based investments as careers and household commitments begin.",
                },
                {
                  stage: "02",
                  title: "Established Professionals",
                  focus: "Growing & Coordinating Wealth",
                  detail:
                    "Managing diversified portfolios, tax considerations, property or business financing, and family milestones in one coordinated plan.",
                },
                {
                  stage: "03",
                  title: "Approaching Retirement",
                  focus: "Financial Independence & Lasting Security",
                  detail:
                    "Preparing for retirement readiness, dependable cash flows, healthcare buffers, and disciplined preservation of accumulated wealth.",
                },
              ].map((item) => (
                <div
                  key={item.stage}
                  className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4 flex items-baseline gap-3">
                    <span className="text-sm font-bold text-[#B08D57] tracking-wider">
                      {item.stage}
                    </span>
                    <h3 className="text-[18px] font-semibold text-[#172B46]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-8 space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#B08D57]">
                      {item.focus}
                    </div>
                    <p className="text-[14px] sm:text-[15px] text-[#172B46]/75 font-normal leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — WHY VANTAGE WEALTH */}
      <section
        id="why-vantage-wealth"
        className="py-16 sm:py-20 bg-[#FAF8F5] border-b border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative w-full h-[280px] sm:h-[360px] lg:h-[400px] rounded-sm overflow-hidden border border-[#E5DFD5] bg-[#FFFFFF] shadow-sm">
                <Image
                  src="/images/home/hero-advisory.png"
                  alt="Vantage Wealth Senior Advisory Perspective"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
              <SectionKicker linePosition="left" textColor="#B08D57">
                OUR CREDIBILITY
              </SectionKicker>

              <h2 className="text-[28px] sm:text-[32px] lg:text-[34px] font-semibold text-[#172B46] tracking-tight leading-[1.2]">
                {aboutPage.section3Heading}
              </h2>

              <p className="text-[17px] sm:text-[18px] font-medium text-[#B08D57] leading-snug">
                {aboutPage.section3Subheading}
              </p>

              <div className="space-y-4">
                {section3Paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] sm:text-[16px] text-[#172B46]/80 font-normal leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E5DFD5] grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#B08D57]">
                    Leadership
                  </div>
                  <p className="text-[13px] font-medium text-[#172B46] mt-1">
                    3 decades of leadership experience in global financial institutions
                  </p>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#B08D57]">
                    Expertise
                  </div>
                  <p className="text-[13px] font-medium text-[#172B46] mt-1">
                    Team of Chartered Accountants with specialised knowledge
                  </p>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#B08D57]">
                    Relationships
                  </div>
                  <p className="text-[13px] font-medium text-[#172B46] mt-1">
                    Trust, transparency and long-term commitment
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR APPROACH & COMMITMENT */}
      <section
        id="our-approach"
        className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-6">
            <div className="space-y-3">
              <SectionKicker linePosition="left" textColor="#B08D57">
                HOW WE PARTNER WITH YOU
              </SectionKicker>

              <h2 className="text-[28px] sm:text-[32px] lg:text-[34px] font-semibold text-[#172B46] tracking-tight leading-[1.2]">
                {aboutPage.section4Heading}
              </h2>

              <p className="text-[17px] sm:text-[18px] font-medium text-[#B08D57] leading-snug">
                {aboutPage.section4Subheading}
              </p>
            </div>

            {section4Paragraphs.length > 0 && (
              <div
                className={`grid gap-6 lg:gap-12 ${
                  section4Paragraphs.length >= 2
                    ? "grid-cols-1 lg:grid-cols-2"
                    : "grid-cols-1 max-w-4xl"
                }`}
              >
                {section4Paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] sm:text-[16px] text-[#172B46]/80 font-normal leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {howWeWorkSteps.map((stage, idx) => (
              <div key={idx} className="border-t-2 border-[#B08D57] pt-5 space-y-2.5">
                <span className="text-2xl font-semibold text-[#B08D57] tracking-tight block">
                  {stage.step}
                </span>
                <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-[#172B46]">
                  {stage.title}
                </h3>
                <p className="text-[14px] text-[#172B46]/75 font-normal leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] px-7 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm group"
            >
              <span>Explore Our Financial Solutions</span>
              <ArrowRight className="w-4 h-4 text-[#C9A975] group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 border border-[#172B46] bg-transparent hover:bg-[#172B46] text-[#172B46] hover:text-[#FFFFFF] px-7 py-3.5 rounded-sm text-xs font-semibold tracking-wider transition-all duration-300"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5 — OUR LEADERSHIP TEAM & MENTORS */}
      <section
        id="leadership"
        className="py-16 sm:py-20 bg-[#F7F5F0] border-b border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-6">
            <div className="space-y-3">
              <SectionKicker linePosition="left" textColor="#B08D57">
                LEADERSHIP &amp; STEWARDSHIP
              </SectionKicker>

              <h2 className="text-[28px] sm:text-[32px] lg:text-[34px] font-semibold text-[#172B46] tracking-tight leading-[1.2]">
                {aboutPage.section5Heading}
              </h2>

              <p className="text-[17px] sm:text-[18px] font-medium text-[#B08D57] leading-snug">
                {aboutPage.section5Subheading}
              </p>
            </div>

            {section5IntroParagraphs.length > 0 && (
              <div
                className={`grid gap-6 lg:gap-10 pt-1 ${
                  section5IntroParagraphs.length >= 3
                    ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                    : section5IntroParagraphs.length === 2
                      ? "grid-cols-1 lg:grid-cols-2"
                      : "grid-cols-1 max-w-4xl"
                }`}
              >
                {section5IntroParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] sm:text-[16px] text-[#172B46]/80 font-normal leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>
            )}
          </div>

          <Suspense fallback={<LeadershipFallback />}>
            <LeadershipAndMentorsContent
              mentorsHeading={aboutPage.mentorsHeading}
              mentorsSubheading={aboutPage.mentorsSubheading}
            />
          </Suspense>
        </div>
      </section>
    </div>
  );
}

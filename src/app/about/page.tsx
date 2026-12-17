import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowDown, ArrowRight, ChevronRight, Users, Mail } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/icons";
import SectionKicker from "@/components/ui/SectionKicker";
import WhoWeServeGrid from "@/components/about/WhoWeServeGrid";
import {
  getBusinessSettings,
  DEFAULT_BUSINESS_SETTINGS,
} from "@/server/repositories/serviceRepository";
import {
  getFounderProfile,
  getPublishedCoFounders,
  getPublishedTeamMembers,
  getPublishedMentors,
  formatExperience,
} from "@/server/repositories/teamRepository";
import { AboutPageContentData, BusinessSettingsData } from "@/types/service";
import { TeamMemberItem } from "@/types/team";

export const metadata: Metadata = {
  title: "About Us | Vantage Wealth",
  description:
    "Discover Vantage Wealth: integrated financial solutions and thoughtful wealth decisions built on financial discipline, clarity, and enduring client relationships.",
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

const WHO_WE_SERVE_GROUPS = [
  {
    key: "young-professionals",
    title: "Young Professionals",
    focus: "BUILDING FINANCIAL FOUNDATIONS",
    detail:
      "Structuring savings habits, risk protection, and early goal-based investments as careers and household commitments begin.",
    imageUrl: "/images/about/young-professionals.jpg",
    imageAlt:
      "Young Indian professional working thoughtfully in a modern corporate office",
  },
  {
    key: "established-professionals",
    title: "Established Professionals",
    focus: "GROWING & COORDINATING WEALTH",
    detail:
      "Managing diversified portfolios, tax considerations, property or business financing, and family milestones in one coordinated plan.",
    imageUrl: "/images/about/established-professionals.jpg",
    imageAlt:
      "Established Indian professional couple reviewing financial planning documents together",
  },
  {
    key: "approaching-retirement",
    title: "Approaching Retirement",
    focus: "FINANCIAL INDEPENDENCE & LASTING SECURITY",
    detail:
      "Preparing for retirement readiness, dependable cash flows, healthcare buffers, and disciplined preservation of accumulated wealth.",
    imageUrl: "/images/about/approaching-retirement.jpg",
    imageAlt:
      "Mature Indian couple enjoying a peaceful moment together representing retirement readiness",
  },
];

function TeamProfileCard({ member }: { member: TeamMemberItem }) {
  return (
    <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm overflow-hidden flex flex-col justify-between hover:border-[#B08D57] hover:shadow-md transition-all duration-300 group">
      <div>
        <div className="relative w-full aspect-[4/3] sm:h-72 sm:aspect-auto bg-[#FAF8F5] overflow-hidden">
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

        <div className="p-5 sm:p-6 space-y-2.5">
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

          <p className="text-[14px] text-[#172B46]/75 font-normal leading-relaxed">
            {splitParagraphs(member.bio)[0] || ""}
          </p>
        </div>
      </div>

      {(member.linkedInUrl || member.email) && (
        <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-[#E5DFD5]/60 flex items-center justify-between gap-3">
          {member.linkedInUrl && (
            <a
              href={member.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#172B46]/80 hover:text-[#B08D57] transition-colors py-1"
            >
              <LinkedinIcon className="w-3.5 h-3.5 text-[#0A66C2]" />
              <span>LinkedIn</span>
            </a>
          )}
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className="inline-flex items-center gap-1 text-xs text-[#172B46]/70 hover:text-[#B08D57] transition-colors py-1"
            >
              <Mail className="w-3.5 h-3.5 text-[#B08D57]" />
              <span>Email</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}

async function TeamSectionsContent({
  section5Heading,
  section5Subheading,
  section5IntroParagraphs,
  mentorsHeading,
  mentorsSubheading,
}: {
  section5Heading: string;
  section5Subheading: string;
  section5IntroParagraphs: string[];
  mentorsHeading: string;
  mentorsSubheading: string;
}) {
  let leaders: TeamMemberItem[] = [];
  let coFounders: TeamMemberItem[] = [];
  let mentors: TeamMemberItem[] = [];

  try {
    const [founder, teamMembers, coFounderRecords, mentorRecords] =
      await Promise.all([
        getFounderProfile(),
        getPublishedTeamMembers(),
        getPublishedCoFounders(),
        getPublishedMentors(),
      ]);

    leaders = [
      ...(founder && founder.status === "PUBLISHED" ? [founder] : []),
      ...teamMembers,
    ].slice(0, 4);

    coFounders = coFounderRecords;
    mentors = mentorRecords;
  } catch (err) {
    console.error("Failed to fetch team sections from PostgreSQL:", err);
  }

  const leaderGridCols =
    leaders.length === 1
      ? ""
      : leaders.length === 2
        ? "grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto"
        : leaders.length === 3
          ? "grid-cols-1 md:grid-cols-3"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  const coFounderGridCols =
    coFounders.length === 1
      ? "grid-cols-1 max-w-md"
      : coFounders.length === 2
        ? "grid-cols-1 md:grid-cols-2 max-w-4xl"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      {/* SECTION 5 — OUR LEADERSHIP TEAM */}
      <section
        id="leadership"
        className="py-12 sm:py-16 lg:py-20 bg-[#F7F5F0] border-b border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <div className="space-y-5">
            <div className="space-y-2.5">
              <h2 className="text-[26px] sm:text-[32px] lg:text-[34px] font-semibold text-[#172B46] tracking-tight leading-[1.2]">
                {section5Heading}
              </h2>
              <p className="text-[16px] sm:text-[18px] font-medium text-[#B08D57] leading-snug">
                {section5Subheading}
              </p>
            </div>

            {section5IntroParagraphs.length > 0 && (
              <div
                className={`grid gap-5 lg:gap-10 pt-1 ${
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
                  <div className="lg:col-span-4 relative w-full aspect-[4/3] sm:h-88 lg:h-full lg:min-h-[380px] lg:aspect-auto bg-[#FAF8F5] overflow-hidden">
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

                  <div className="lg:col-span-8 p-6 sm:p-10 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#B08D57]">
                        {leader.designation}
                      </span>
                      {leader.experienceYears && (
                        <span className="text-xs font-medium text-[#172B46]/65">
                          {formatExperience(leader.experienceYears)}
                        </span>
                      )}
                    </div>

                    <h3 className="text-[22px] sm:text-[26px] font-semibold text-[#172B46] leading-snug">
                      {leader.name}
                    </h3>

                    {leader.credentials && (
                      <p className="text-xs font-semibold text-[#B08D57]">
                        {leader.credentials}
                      </p>
                    )}

                    <div className="space-y-3">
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
                      <div className="pt-3 border-t border-[#E5DFD5]/60 flex flex-wrap items-center gap-6">
                        {leader.linkedInUrl && (
                          <a
                            href={leader.linkedInUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#172B46]/80 hover:text-[#B08D57] transition-colors py-1"
                          >
                            <LinkedinIcon className="w-3.5 h-3.5 text-[#0A66C2]" />
                            <span>LinkedIn Profile</span>
                          </a>
                        )}
                        {leader.email && (
                          <a
                            href={`mailto:${leader.email}`}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#172B46]/75 hover:text-[#B08D57] transition-colors py-1"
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
            <div className={`grid ${leaderGridCols} gap-6 sm:gap-7`}>
              {leaders.map((leader) => (
                <TeamProfileCard key={leader.id} member={leader} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 6 — OUR CO-FOUNDERS (rendered only when >= 1 published co-founder exists) */}
      {coFounders.length > 0 && (
        <section
          id="co-founders"
          className="py-12 sm:py-16 lg:py-20 bg-[#FFFFFF] border-b border-[#E5DFD5]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-2.5">
              <h2 className="text-[26px] sm:text-[32px] lg:text-[34px] font-semibold text-[#172B46] tracking-tight leading-[1.2]">
                Our Co-founders
              </h2>
              <p className="text-[16px] sm:text-[18px] font-medium text-[#B08D57] leading-snug">
                Shared Vision. Complementary Expertise.
              </p>
            </div>

            <div className={`grid ${coFounderGridCols} gap-6 sm:gap-7`}>
              {coFounders.map((coFounder) => (
                <TeamProfileCard key={coFounder.id} member={coFounder} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 7 — OUR MENTORS (rendered only when >= 1 published mentor exists) */}
      {mentors.length > 0 && (
        <section
          id="mentors"
          className="py-12 sm:py-16 lg:py-20 bg-[#F7F5F0] border-b border-[#E5DFD5]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
            <div className="space-y-2">
              <SectionKicker linePosition="left" textColor="#B08D57">
                MENTORSHIP &amp; COUNSEL
              </SectionKicker>
              <h2 className="text-[24px] sm:text-[30px] font-semibold text-[#172B46] tracking-tight">
                {mentorsHeading}
              </h2>
              {mentorsSubheading && (
                <p className="text-[15px] text-[#172B46]/75 font-normal leading-relaxed max-w-3xl">
                  {mentorsSubheading}
                </p>
              )}
            </div>

            <div
              className={`grid gap-6 sm:gap-7 ${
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
                  className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-5 sm:p-7 flex flex-col sm:flex-row gap-5 sm:gap-6 items-start hover:border-[#B08D57] transition-colors"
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
                    <h3 className="text-[18px] font-semibold text-[#172B46]">
                      {mentor.name}
                    </h3>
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
        </section>
      )}
    </>
  );
}

function TeamSectionsFallback() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#F7F5F0] border-b border-[#E5DFD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-80 bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm"
            />
          ))}
        </div>
      </div>
    </section>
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

  const heroSubheading =
    !aboutPage.section1Subheading ||
    aboutPage.section1Subheading ===
      "Your Trusted Partner in Financial Well-being"
      ? "Integrated Financial Solutions. Thoughtful Wealth Decisions."
      : aboutPage.section1Subheading;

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
      {/* SECTION 1 — ABOUT VANTAGE WEALTH (HERO, MOBILE-FIRST) */}
      <section
        id="about-vantage-wealth"
        className="relative w-full bg-[#F7F5F0] border-b border-[#E5DFD5] pt-5 pb-12 sm:pt-6 sm:pb-16 lg:pb-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
          <nav className="flex items-center gap-2 text-xs text-[#172B46]/60 font-medium">
            <Link href="/" className="hover:text-[#B08D57] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#B08D57]" />
            <span className="text-[#172B46] font-semibold">About Us</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-6 min-w-0 space-y-4 sm:space-y-5">
              <h1 className="text-[32px] sm:text-[42px] lg:text-[48px] font-semibold text-[#172B46] tracking-tight leading-[1.14]">
                {aboutPage.section1Heading}
              </h1>

              <p className="text-[17px] sm:text-[20px] font-medium text-[#B08D57] leading-snug">
                {heroSubheading}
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

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-2">
                <Link
                  href="/consultation"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] px-7 py-3.5 rounded-sm text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm group"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-4 h-4 text-[#C9A975] group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="#our-approach"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] border border-[#172B46] bg-transparent hover:bg-[#172B46] text-[#172B46] hover:text-[#FFFFFF] px-7 py-3.5 rounded-sm text-xs font-semibold tracking-wider transition-all duration-300"
                >
                  Explore Our Approach
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-[440px] rounded-sm overflow-hidden shadow-lg border border-[#E5DFD5] bg-[#FFFFFF]">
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

      {/* SECTION 2 — WHO WE SERVE (FULL-WIDTH INTRO + 3-COLUMN DESKTOP GRID) */}
      <section
        id="who-we-serve"
        className="py-12 sm:py-16 lg:py-20 bg-[#FFFFFF] border-b border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="space-y-4">
            <div className="space-y-2.5">
              <h2 className="text-[26px] sm:text-[32px] lg:text-[34px] font-semibold text-[#172B46] tracking-tight leading-[1.2]">
                {aboutPage.section2Heading}
              </h2>
              <p className="text-[16px] sm:text-[18px] font-medium text-[#B08D57] leading-snug">
                {aboutPage.section2Subheading}
              </p>
            </div>

            {section2Paragraphs.length > 0 && (
              <div
                className={`grid gap-4 lg:gap-12 pt-1 ${
                  section2Paragraphs.length >= 2
                    ? "grid-cols-1 lg:grid-cols-2"
                    : "grid-cols-1"
                }`}
              >
                {section2Paragraphs.map((para, idx) => (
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

          <WhoWeServeGrid groups={WHO_WE_SERVE_GROUPS} />
        </div>
      </section>

      {/* SECTION 3 — WHY VANTAGE WEALTH */}
      <section
        id="why-vantage-wealth"
        className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5] border-b border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-5 min-w-0 order-2 lg:order-1">
              <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-[400px] rounded-sm overflow-hidden border border-[#E5DFD5] bg-[#FFFFFF] shadow-sm">
                <Image
                  src="/images/home/hero-advisory.png"
                  alt="Vantage Wealth Senior Advisory Perspective"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 order-1 lg:order-2 space-y-4 sm:space-y-5">
              <h2 className="text-[26px] sm:text-[32px] lg:text-[34px] font-semibold text-[#172B46] tracking-tight leading-[1.2]">
                {aboutPage.section3Heading}
              </h2>

              <p className="text-[16px] sm:text-[18px] font-medium text-[#B08D57] leading-snug">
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

              <div className="pt-4 border-t border-[#E5DFD5] grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#B08D57]">
                    Leadership
                  </div>
                  <p className="text-[13px] font-medium text-[#172B46] mt-1 leading-relaxed">
                    3 decades of leadership experience in global financial institutions
                  </p>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#B08D57]">
                    Expertise
                  </div>
                  <p className="text-[13px] font-medium text-[#172B46] mt-1 leading-relaxed">
                    Team of Chartered Accountants with specialised knowledge
                  </p>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#B08D57]">
                    Relationships
                  </div>
                  <p className="text-[13px] font-medium text-[#172B46] mt-1 leading-relaxed">
                    Trust, transparency and long-term commitment
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — OUR APPROACH & COMMITMENT (NO NUMBERING, VISUAL FLOW, NO BOTTOM BUTTONS) */}
      <section
        id="our-approach"
        className="py-12 sm:py-16 lg:py-20 bg-[#FFFFFF] border-b border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <div className="space-y-5">
            <div className="space-y-2.5">
              <h2 className="text-[26px] sm:text-[32px] lg:text-[34px] font-semibold text-[#172B46] tracking-tight leading-[1.2]">
                {aboutPage.section4Heading}
              </h2>

              <p className="text-[16px] sm:text-[18px] font-medium text-[#B08D57] leading-snug">
                {aboutPage.section4Subheading}
              </p>
            </div>

            {section4Paragraphs.length > 0 && (
              <div
                className={`grid gap-5 lg:gap-12 ${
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

          {/* Mobile-first vertical process flow -> Desktop horizontal flow with connectors */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 lg:gap-5 items-stretch">
            {howWeWorkSteps.map((stage, idx) => {
              const isLast = idx === howWeWorkSteps.length - 1;
              return (
                <div
                  key={idx}
                  className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2 lg:gap-3"
                >
                  <div className="flex-1 bg-[#F7F5F0]/60 border border-[#E5DFD5] border-t-2 border-t-[#B08D57] rounded-sm p-5 sm:p-6 space-y-2">
                    <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-[#172B46]">
                      {stage.title}
                    </h3>
                    <p className="text-[14px] text-[#172B46]/80 font-normal leading-relaxed">
                      {stage.description}
                    </p>
                  </div>

                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-center py-1 lg:py-0 shrink-0"
                    >
                      <ArrowDown className="w-4 h-4 text-[#B08D57] lg:hidden" />
                      <ArrowRight className="hidden lg:block w-4 h-4 text-[#B08D57]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTIONS 5, 6, 7 — LEADERSHIP TEAM, CONDITIONAL CO-FOUNDERS, CONDITIONAL MENTORS */}
      <Suspense fallback={<TeamSectionsFallback />}>
        <TeamSectionsContent
          section5Heading={aboutPage.section5Heading}
          section5Subheading={aboutPage.section5Subheading}
          section5IntroParagraphs={section5IntroParagraphs}
          mentorsHeading={aboutPage.mentorsHeading}
          mentorsSubheading={aboutPage.mentorsSubheading}
        />
      </Suspense>

      {/* SECTION 8 — ARN REGISTRATION NUMBER */}
      <div className="bg-[#FFFFFF] py-5 sm:py-6 border-b border-[#E5DFD5]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <p className="text-xs font-medium tracking-[0.12em] text-[#172B46]/70">
            ARN: 368286
          </p>
        </div>
      </div>
    </div>
  );
}

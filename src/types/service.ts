export type ServiceStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type ServicePillar = "PROTECT" | "PERFORM" | "PRESERVE";

export interface ServiceBenefit {
  title: string;
  description: string;
  icon?: string;
}

export interface ServiceFeature {
  title: string;
  description: string;
  image?: string;
  icon?: string;
}

export interface ServiceProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface ServiceAudienceItem {
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceContentSection {
  heading: string;
  body: string;
  image?: string;
  order: number;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc?: string | null;
  heroHeading?: string | null;
  heroSubtext?: string | null;
  heroImage?: string | null;
  heroImageAlt?: string | null;
  thumbnailImage?: string | null;
  thumbnailAlt?: string | null;
  iconName?: string | null;
  pillarCategory: ServicePillar;
  pillarOrder: number;
  contentHeading?: string | null;
  benefits?: ServiceBenefit[] | null;
  features?: ServiceFeature[] | null;
  processHeading?: string | null;
  processSubtext?: string | null;
  processSteps?: ServiceProcessStep[] | null;
  whoWeHelpHeading?: string | null;
  whoWeHelp?: ServiceAudienceItem[] | null;
  faqs?: ServiceFaqItem[] | null;
  contentSections?: ServiceContentSection[] | null;
  ctaHeading?: string | null;
  ctaDescription?: string | null;
  ctaButtonText?: string | null;
  ctaButtonUrl?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  ogImage?: string | null;
  status: ServiceStatus;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceFormData {
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc?: string;
  heroHeading?: string;
  heroSubtext?: string;
  heroImage?: string;
  heroImageAlt?: string;
  thumbnailImage?: string;
  thumbnailAlt?: string;
  iconName?: string;
  pillarCategory?: ServicePillar;
  pillarOrder?: number;
  contentHeading?: string;
  benefits?: ServiceBenefit[];
  features?: ServiceFeature[];
  processHeading?: string;
  processSubtext?: string;
  processSteps?: ServiceProcessStep[];
  whoWeHelpHeading?: string;
  whoWeHelp?: ServiceAudienceItem[];
  faqs?: ServiceFaqItem[];
  contentSections?: ServiceContentSection[];
  ctaHeading?: string;
  ctaDescription?: string;
  ctaButtonText?: string;
  ctaButtonUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
  status: ServiceStatus;
  displayOrder: number;
}

export interface AboutPillarItem {
  title: string;
  description: string;
}

export interface PhilosophyPillarItem {
  key: string;
  title: string;
  subtitle: string;
  description: string;
  scope?: string;
  image?: string;
}

export interface HowWeWorkStepItem {
  step: string;
  title: string;
  description: string;
}

export interface AboutPageContentData {
  section1Heading: string;
  section1Subheading: string;
  section1Body: string;
  section2Heading: string;
  section2Subheading: string;
  section2Body: string;
  section3Heading: string;
  section3Subheading: string;
  section3Body: string;
  section4Heading: string;
  section4Subheading: string;
  section4Body: string;
  section5Heading: string;
  section5Subheading: string;
  section5Intro: string;
  mentorsHeading: string;
  mentorsSubheading: string;
}

export interface BusinessSettingsData {
  companyName: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  consultationUrl: string;
  copyrightNotice: string;
  // Homepage Hero CMS
  heroHeading?: string;
  heroSubheading?: string;
  heroNarrative?: string;
  heroImageUrl?: string;
  heroImageAlt?: string;
  heroImagePosition?: string;
  heroCtaText?: string;
  heroCtaUrl?: string;
  // Homepage About Vantage Wealth CMS
  aboutEyebrow?: string;
  aboutHeading?: string;
  aboutNarrative?: string;
  aboutClosingStatement?: string;
  aboutPillars?: AboutPillarItem[];
  aboutCtaText?: string;
  aboutCtaUrl?: string;
  aboutImageUrl?: string;
  aboutImageAlt?: string;
  aboutImagePosition?: string;
  aboutPublished?: boolean;
  aboutPageData?: AboutPageContentData;
  // Homepage Leadership, Philosophy & How We Work CMS
  leadershipEyebrow?: string;
  leadershipHeading?: string;
  leadershipSubheading?: string;
  philosophyEyebrow?: string;
  philosophyHeading?: string;
  philosophySubheading?: string;
  philosophyPillars?: PhilosophyPillarItem[];
  howWeWorkEyebrow?: string;
  howWeWorkHeading?: string;
  howWeWorkSubheading?: string;
  howWeWorkSteps?: HowWeWorkStepItem[];
  // WhatsApp Floating Contact Widget
  whatsappEnabled?: boolean;
  whatsappUrl?: string;
  whatsappMessage?: string;
  whatsappTooltip?: string;
}

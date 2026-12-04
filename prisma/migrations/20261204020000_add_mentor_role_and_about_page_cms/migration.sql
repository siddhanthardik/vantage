-- Additive migration: Add MENTOR to MemberRole and aboutPageData JSONB to BusinessSettings
ALTER TYPE "MemberRole" ADD VALUE IF NOT EXISTS 'MENTOR';

ALTER TABLE "BusinessSettings"
ADD COLUMN IF NOT EXISTS "aboutPageData" JSONB;

UPDATE "BusinessSettings"
SET "aboutPageData" = jsonb_build_object(
  'section1Heading', 'About Vantage Wealth',
  'section1Subheading', 'Your Trusted Partner in Financial Well-being',
  'section1Body', E'Born from a personal investing journey and backed by decades of financial leadership experience, Vantage Wealth was founded on a simple belief: financial well-being requires more than choosing the right investments. It calls for clarity, discipline and a connected approach to financial decisions.\n\nGuided by our philosophy of Protect. Perform. Preserve., we bring together investment solutions, risk protection, strategic financing, tax planning support and retirement solutions to help individuals and families build a stronger financial future.',
  'section2Heading', 'Who We Serve',
  'section2Subheading', 'Financial Solutions for Every Stage of Your Professional Journey',
  'section2Body', E'We work with young professionals building their financial foundations, established professionals focused on growing and managing wealth, and individuals approaching retirement who seek financial independence and lasting security.\n\nEach stage brings unique opportunities, responsibilities and financial priorities. Our focus is on connecting clients with relevant solutions that reflect their ambitions, circumstances and evolving needs.',
  'section3Heading', 'Why Vantage Wealth',
  'section3Subheading', 'Professional Expertise. Personal Understanding. Lasting Relationships.',
  'section3Body', E'What sets Vantage Wealth apart is the combination of professional credibility, practical investment experience and a genuine commitment to understanding each client''s financial needs.\n\nBacked by 3 decades of leadership experience in global financial institutions, team of Chartered Accountants with specialised knowledge, we bring financial discipline and a relationship-led approach to every engagement.\n\nWe take the time to listen, simplify complex choices and help clients make informed decisions, building relationships founded on trust, transparency and long-term commitment.',
  'section4Heading', 'Our Approach & Commitment',
  'section4Subheading', 'Understanding Your Needs. Connecting the Right Solutions.',
  'section4Body', E'We begin by understanding your financial goals, existing investments, commitments and future priorities. We then assess your needs and connect you with suitable solutions across investments, protection, financing and retirement.\n\nOur commitment extends beyond individual transactions through ongoing engagement, periodic reviews and transparent communication, helping you navigate changing financial needs with clarity and confidence.',
  'section5Heading', 'Our Leadership Team',
  'section5Subheading', 'Experienced Professionals. Shared Values. One Commitment.',
  'section5Intro', E'At Vantage Wealth, we believe that trusted financial relationships are built on experience, integrity and a deep understanding of our clients'' needs.\n\nOur leadership team brings together diverse professional expertise, practical experience and a shared commitment to delivering thoughtful, personalised financial solutions.\n\nUnited by our philosophy of Protect. Perform. Preserve., we aim to simplify financial decisions, build lasting relationships and help clients pursue their financial aspirations with confidence.',
  'mentorsHeading', 'Our Mentors',
  'mentorsSubheading', 'Experienced Perspectives Guiding Our Practice.'
)
WHERE "id" = 'default';

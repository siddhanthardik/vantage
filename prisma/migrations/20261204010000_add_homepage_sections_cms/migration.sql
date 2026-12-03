-- Additive CMS fields for Homepage 6-Section Architecture (About Pillars, Leadership Header, Philosophy 3P, How We Work)
ALTER TABLE "BusinessSettings"
ADD COLUMN IF NOT EXISTS "aboutPillars" JSONB,
ADD COLUMN IF NOT EXISTS "leadershipEyebrow" TEXT NOT NULL DEFAULT 'OUR LEADERSHIP TEAM',
ADD COLUMN IF NOT EXISTS "leadershipHeading" TEXT NOT NULL DEFAULT 'Experienced Professionals Guiding Your Wealth.',
ADD COLUMN IF NOT EXISTS "leadershipSubheading" TEXT NOT NULL DEFAULT 'Our advisory practice brings together seasoned professionals focused on disciplined planning and long-term relationships.',
ADD COLUMN IF NOT EXISTS "philosophyEyebrow" TEXT NOT NULL DEFAULT 'OUR PHILOSOPHY',
ADD COLUMN IF NOT EXISTS "philosophyHeading" TEXT NOT NULL DEFAULT 'Protect. Perform. Preserve.',
ADD COLUMN IF NOT EXISTS "philosophySubheading" TEXT NOT NULL DEFAULT 'Financial well-being is about more than building wealth. It is about safeguarding what matters, making informed decisions and keeping your plan aligned with your goals.',
ADD COLUMN IF NOT EXISTS "philosophyPillars" JSONB,
ADD COLUMN IF NOT EXISTS "howWeWorkEyebrow" TEXT NOT NULL DEFAULT 'HOW WE WORK',
ADD COLUMN IF NOT EXISTS "howWeWorkHeading" TEXT NOT NULL DEFAULT 'A Considered Process Around Your Goals.',
ADD COLUMN IF NOT EXISTS "howWeWorkSubheading" TEXT NOT NULL DEFAULT 'Four structured stages that bring clarity, coordination and continuity to your financial decisions.',
ADD COLUMN IF NOT EXISTS "howWeWorkSteps" JSONB;

-- Populate structured JSON defaults for existing BusinessSettings row
UPDATE "BusinessSettings"
SET
  "aboutPillars" = '[
    {"title":"Who We Are","description":"An Indian wealth advisory practice focused on bringing investment, protection, financing, tax and retirement decisions into one coherent view."},
    {"title":"Who We Serve","description":"Individuals, salaried professionals, business owners and families seeking structured, long-term financial guidance."},
    {"title":"Why Choose Vantage Wealth","description":"Objective recommendations shaped around your priorities and liquidity needs rather than isolated product sales."},
    {"title":"Our Approach","description":"Every decision is evaluated in context—balancing protection, capital growth, tax efficiency and ongoing review."}
  ]'::jsonb,
  "philosophyPillars" = '[
    {"key":"PROTECT","title":"PROTECT","subtitle":"Safeguard what matters.","description":"Assess life, health and liability risks so your family''s financial responsibilities and assets remain well supported.","scope":"Life • Health • Liabilities • Assets"},
    {"key":"PERFORM","title":"PERFORM","subtitle":"Make informed financial decisions.","description":"Evaluate suitable investment avenues, financing structures and tax considerations aligned with your objectives and time horizon.","scope":"Investments • Financing • Tax Planning"},
    {"key":"PRESERVE","title":"PRESERVE","subtitle":"Align wealth with long-term goals.","description":"Plan for retirement readiness, dependable cash flow and regular portfolio reviews as life circumstances evolve.","scope":"Retirement • Continuity • Portfolio Reviews"}
  ]'::jsonb,
  "howWeWorkSteps" = '[
    {"step":"01","title":"UNDERSTAND","description":"Understand the client''s circumstances, priorities and objectives."},
    {"step":"02","title":"EVALUATE","description":"Review existing arrangements and relevant considerations."},
    {"step":"03","title":"CONNECT","description":"Coordinate appropriate solutions and professional expertise."},
    {"step":"04","title":"REVIEW","description":"Revisit arrangements as circumstances and needs evolve."}
  ]'::jsonb
WHERE "id" = 'default';

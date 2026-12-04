-- Update Risk Management & Insurance Solutions images to high-resolution editorial assets
UPDATE "Service"
SET
  "heroImage" = '/images/services/wealth-protection-hero.png',
  "heroImageAlt" = 'Indian family walking together in warm evening light representing financial protection and care',
  "thumbnailImage" = '/images/services/wealth-protection-hero.png',
  "thumbnailAlt" = 'Indian family walking together in warm evening light representing financial protection and care',
  "ogImage" = '/images/services/wealth-protection-hero.png',
  "ctaDescription" = 'Speak with our advisory team for a structured, practical review of your life, health, and liability cover.',
  "features" = '[
    {"icon":"ShieldCheck","image":"/images/services/term-life-protection.png","title":"Term Life Protection","description":"Pure life cover sized around your household''s ongoing living costs, loans, and long-term family responsibilities."},
    {"icon":"Users","image":"/images/services/health-protection.png","title":"Family Health & Critical Care","description":"Health cover designed around rising medical costs so hospitalisation does not disturb your long-term savings."},
    {"icon":"Briefcase","image":"/images/services/business-finance.png","title":"Business & Key Person Cover","description":"Practical protection considerations for business owners, partners, and key contributors."},
    {"icon":"Lock","image":"/images/services/loan-asset-protection.png","title":"Loan & Asset Protection","description":"Aligning cover with major liabilities such as home loans and property commitments."}
  ]'::jsonb
WHERE "id" = 'srv_risk_management_insurance';

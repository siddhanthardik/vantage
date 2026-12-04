-- Update Homepage Philosophy (3P) CMS copy and editorial image mappings to match approved visual reference
UPDATE "BusinessSettings"
SET
  "philosophyEyebrow" = 'OUR PHILOSOPHY',
  "philosophyHeading" = 'Protect. Perform. Preserve.',
  "philosophySubheading" = 'A connected approach to financial well-being, from safeguarding what matters to building and sustaining your future.',
  "philosophyPillars" = '[
    {"key":"PROTECT","title":"Protect","subtitle":"Safeguard what matters.","description":"Protect your family, assets and financial commitments by understanding risks and exploring suitable protection solutions.","scope":"Family • Health • Assets","image":"/images/services/wealth-protection-hero.png"},
    {"key":"PERFORM","title":"Perform","subtitle":"Make Your Wealth Work.","description":"Pursue your financial aspirations through disciplined investments, efficient financing and informed tax decisions.","scope":"Investments • Financing • Tax","image":"/images/home/philosophy-perform.png"},
    {"key":"PRESERVE","title":"Preserve","subtitle":"Secure Your Financial Future.","description":"Prepare for retirement, manage long-term financial needs and maintain financial confidence through life''s transitions.","scope":"Retirement • Income • Continuity","image":"/images/home/philosophy-preserve.png"}
  ]'::jsonb
WHERE "id" = 'default';

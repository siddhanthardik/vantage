-- Point chess-king and investment-advisory-hero references to their white-border-trimmed clean copies

UPDATE "Service"
SET "features" = jsonb_set(
  "features",
  '{0,image}',
  '"/images/services/chess-king-clean.png"'::jsonb
)
WHERE "id" = 'srv_risk_management_insurance';

UPDATE "Service"
SET
  "heroImage" = '/images/services/investment-advisory-hero-clean.png',
  "ogImage" = '/images/services/investment-advisory-hero-clean.png'
WHERE "id" = 'srv_investment_solutions';

UPDATE "Service"
SET "features" = jsonb_set(
  "features",
  '{1,image}',
  '"/images/services/investment-advisory-hero-clean.png"'::jsonb
)
WHERE "id" = 'srv_ongoing_portfolio_reviews';

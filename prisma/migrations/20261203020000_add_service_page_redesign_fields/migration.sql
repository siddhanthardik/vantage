-- AlterTable
ALTER TABLE "Service" ADD COLUMN     "heroImageAlt" TEXT,
ADD COLUMN     "contentHeading" TEXT,
ADD COLUMN     "processHeading" TEXT,
ADD COLUMN     "processSubtext" TEXT,
ADD COLUMN     "whoWeHelpHeading" TEXT,
ADD COLUMN     "whoWeHelp" JSONB DEFAULT '[]',
ADD COLUMN     "faqs" JSONB DEFAULT '[]',
ADD COLUMN     "ctaDescription" TEXT;

-- 1. Risk Management & Insurance Solutions (PROTECT)
UPDATE "Service"
SET
  "heroImageAlt" = 'Family walking together in warm evening light representing protection and care',
  "contentHeading" = 'Why Risk Management & Insurance Matters',
  "processHeading" = 'How We Assess & Structure Protection',
  "processSubtext" = 'A clear, objective review focused on your family''s real commitments and long-term security.',
  "whoWeHelpHeading" = 'Who We Help',
  "whoWeHelp" = '[
    {"title": "Young & Growing Families", "description": "Parents securing their children''s education, household income, and home loan commitments."},
    {"title": "Business Owners & Partners", "description": "Founders protecting enterprise continuity, key-person reliance, and partnership stability."},
    {"title": "Salaried Professionals", "description": "Earners ensuring health and term life cover keeps pace with rising income and responsibilities."},
    {"title": "Families Reviewing Existing Policies", "description": "Individuals looking to simplify overlapping policies and close critical coverage gaps."}
  ]'::jsonb,
  "faqs" = '[
    {"question": "How do you decide how much term life cover a family needs?", "answer": "We look at your household''s ongoing living expenses, outstanding loans, future goals like children''s education, and existing savings so the cover reflects what your family would genuinely need."},
    {"question": "Does Vantage Wealth issue insurance policies directly?", "answer": "No. Vantage Wealth is not an insurance company. We help assess your protection needs objectively and coordinate suitable policies with established, regulated insurance providers."},
    {"question": "Should insurance be combined with investment plans?", "answer": "In most cases, keeping pure protection separate from investments gives clearer cover at a lower cost and keeps your investment plan flexible."},
    {"question": "How often should existing health and life policies be reviewed?", "answer": "It is sensible to review your cover every one to two years, or whenever you experience a major milestone such as marriage, a child, a home purchase, or a change in business liabilities."}
  ]'::jsonb,
  "ctaDescription" = 'Speak with our advisory team for an objective review of your family''s life, health, and liability protection.'
WHERE "slug" = 'risk-management-insurance';

-- 2. Investment Solutions & Portfolio Advisory (PERFORM)
UPDATE "Service"
SET
  "heroImageAlt" = 'Laptop showing investment growth charts alongside desk greenery',
  "contentHeading" = 'Why Structured Investment Advisory Matters',
  "fullDesc" = 'A disciplined and research-driven approach to help you grow your wealth with clarity, confidence and a long-term perspective. We build well-diversified investment plans tailored to your personal goals, time horizon and comfort with risk.',
  "benefits" = '[
    {"icon": "Target", "title": "Consolidated Portfolio View", "description": "Bring scattered holdings together into a clear, easy-to-track investment plan."},
    {"icon": "Layers", "title": "Careful Manager Selection", "description": "Thorough research across funds and strategies rather than chasing recent market winners."},
    {"icon": "TrendingUp", "title": "Risk-Aware Allocation", "description": "Balance growth, stability, and access to cash so your money matches when you need it."},
    {"icon": "Users", "title": "Acting in Your Interests", "description": "Clear, objective guidance shaped around your family''s goals and time horizon."}
  ]'::jsonb,
  "processHeading" = 'How We Build Your Investment Plan',
  "processSubtext" = 'A straightforward, step-by-step approach designed around your goals rather than market noise.',
  "whoWeHelpHeading" = 'Who We Help',
  "whoWeHelp" = '[
    {"title": "Professionals Building Wealth", "description": "Individuals setting up disciplined monthly or lump-sum investments for long-term goals."},
    {"title": "Entrepreneurs & Business Families", "description": "Founders deploying surplus business or exit liquidity thoughtfully across asset classes."},
    {"title": "Multi-Account Investors", "description": "Families with scattered mutual funds and shares who want one clear, coordinated view."},
    {"title": "Eligible High-Net-Worth Investors", "description": "Clients exploring PMS or AIFs alongside core mutual fund portfolios, subject to suitability."}
  ]'::jsonb,
  "faqs" = '[
    {"question": "Do I need a large amount to start investing with Vantage Wealth?", "answer": "Not at all. Many clients begin with structured mutual fund plans and SIPs, while specialised options like PMS or AIFs apply only when eligible and appropriate for your goals."},
    {"question": "Do you recommend individual stocks or short-term trading tips?", "answer": "No. We focus on well-diversified, goal-based portfolios primarily through mutual funds and regulated investment structures rather than individual stock tips."},
    {"question": "Are investment returns guaranteed?", "answer": "No. Market-linked investments fluctuate over the short term. We manage risk by matching your investments to your time horizon and spreading money thoughtfully across asset classes."},
    {"question": "Can you review investments I already hold elsewhere?", "answer": "Yes. We can review your existing mutual funds and holdings to check for overlaps, unnecessary costs, or misalignment with your current goals."}
  ]'::jsonb,
  "ctaDescription" = 'Discuss your goals and time horizon with our advisors to build a clear, well-structured investment plan.'
WHERE "slug" = 'investment-solutions';

-- 3. Strategic Financing & Liability Solutions (PERFORM)
UPDATE "Service"
SET
  "heroImageAlt" = 'Modern architectural residence in warm golden hour light representing property and strategic financing',
  "contentHeading" = 'Why Thoughtful Financing & Liability Management Matters',
  "fullDesc" = 'Access liquidity and structure your borrowing without disrupting your long-term investments. Working alongside established banks and lending institutions, we help you compare borrowing options, refinance costly debt, and align repayments with your cash flow.',
  "benefits" = '[
    {"icon": "Briefcase", "title": "Liquidity Without Selling Assets", "description": "Explore borrowing against investments or property instead of disturbing long-term compounding."},
    {"icon": "TrendingUp", "title": "Lower Borrowing Costs", "description": "Compare interest rates, fees, and repayment terms across established lenders."},
    {"icon": "Layers", "title": "Simplified Cash Flow", "description": "Consolidate scattered loans into clear, manageable repayment schedules."},
    {"icon": "ShieldCheck", "title": "Coordinated Advisory Support", "description": "Guidance on how borrowing affects your wider tax, liquidity, and investment plan."}
  ]'::jsonb,
  "processHeading" = 'How We Structure Financing',
  "processSubtext" = 'A practical evaluation of your borrowing options in coordination with established lending institutions.',
  "whoWeHelpHeading" = 'Who We Help',
  "whoWeHelp" = '[
    {"title": "Home Buyers & Property Owners", "description": "Families evaluating new home loans or property-backed facilities at competitive terms."},
    {"title": "Investors Needing Short-Term Liquidity", "description": "Clients considering a Loan Against Securities (LAS) rather than redeeming long-term funds."},
    {"title": "Borrowers Refinancing High-Cost Debt", "description": "Individuals looking to consolidate multiple loans or reduce existing interest outgo."},
    {"title": "Business Owners", "description": "Entrepreneurs planning working-capital bridges without straining personal reserves."}
  ]'::jsonb,
  "faqs" = '[
    {"question": "Is Vantage Wealth a bank or direct lender?", "answer": "No. Vantage Wealth is an advisory firm, not a bank or NBFC. We help you evaluate suitable structures and coordinate with established lending institutions."},
    {"question": "When does a Loan Against Securities make sense?", "answer": "When you need temporary liquidity and prefer not to sell long-term investments or trigger avoidable capital gains, subject to lender terms and market risk."},
    {"question": "Can you guarantee loan approval or a specific interest rate?", "answer": "No. Final loan approval, sanction limits, and interest rates are always determined by the lending institution based on credit assessment and documentation."},
    {"question": "How does borrowing fit into overall wealth planning?", "answer": "Every loan affects your monthly cash flow, emergency buffer, and tax position. Reviewing financing alongside your investments helps avoid over-leveraging."}
  ]'::jsonb,
  "ctaDescription" = 'Speak with our team to evaluate borrowing, refinancing, or liquidity options alongside your wider financial plan.'
WHERE "slug" = 'strategic-financing';

-- 4. Tax Advisory & Tax Compliance (PERFORM)
UPDATE "Service"
SET
  "heroImageAlt" = 'Executive desk with financial planning statements and fountain pen in warm natural light',
  "contentHeading" = 'Why Integrated Tax Planning Matters',
  "processHeading" = 'Our Tax Advisory Process',
  "processSubtext" = 'Clear, lawful tax planning and compliance coordinated seamlessly with your investment and family goals.',
  "whoWeHelpHeading" = 'Who We Help',
  "whoWeHelp" = '[
    {"title": "Salaried Professionals & Executives", "description": "Earners managing salary structures, bonuses, ESOPs, and capital gains cleanly."},
    {"title": "Business Owners & Consultants", "description": "Founders and self-employed professionals aligning personal and business tax obligations."},
    {"title": "Active Investors & Property Sellers", "description": "Families planning equity redemptions or real estate sales to manage capital gains lawfully."},
    {"title": "Families Seeking Reliable Filing Support", "description": "Individuals wanting accurate income tax return preparation and year-round clarity."}
  ]'::jsonb,
  "faqs" = '[
    {"question": "How is tax advisory different from just filing an annual return?", "answer": "Filing looks backward at the year that ended. Tax planning looks ahead — coordinating holding periods, capital gains, and deductions before decisions are made."},
    {"question": "Can Vantage Wealth work alongside my existing Chartered Accountant?", "answer": "Yes. Many clients have an existing CA for business audits or filings, and we coordinate smoothly on investment-related capital gains and personal tax planning."},
    {"question": "Does Vantage Wealth act as a tax authority or offer automated tax-loss software?", "answer": "No. We provide human-led, lawful tax planning guidance and coordinate return preparation with qualified tax professionals."},
    {"question": "When is the best time to review my tax position?", "answer": "Reviewing early in the financial year and again before March gives enough time to plan capital gains and eligible deductions calmly without last-minute rushing."}
  ]'::jsonb,
  "ctaDescription" = 'Connect with our advisory team to align your tax planning, capital gains, and annual compliance.'
WHERE "slug" = 'tax-advisory';

-- 5. Retirement Planning (PRESERVE)
UPDATE "Service"
SET
  "heroImage" = '/images/services/retirement-planning.png',
  "ogImage" = '/images/services/retirement-planning.png',
  "heroImageAlt" = 'Mature couple enjoying a peaceful retirement lifestyle together on a sunlit garden terrace',
  "contentHeading" = 'Why Early & Structured Retirement Planning Matters',
  "fullDesc" = 'Plan for genuine financial independence in your retirement years. We help estimate realistic living and healthcare expenses taking inflation into account, identify any savings gaps early, and build steady, reliable income streams for the decades ahead.',
  "processHeading" = 'How We Plan Your Retirement',
  "processSubtext" = 'A calm, practical roadmap from building your retirement savings to drawing a steady income.',
  "whoWeHelpHeading" = 'Who We Help',
  "whoWeHelp" = '[
    {"title": "Mid-Career Professionals (35–50)", "description": "Earners building a disciplined retirement corpus while balancing family responsibilities."},
    {"title": "Pre-Retirees (50–60)", "description": "Individuals preparing to shift smoothly from earning years to dependable retirement income."},
    {"title": "Retirees & Senior Couples", "description": "Families structuring withdrawals, fixed income, and healthcare reserves to outpace inflation."},
    {"title": "Business Owners", "description": "Founders building personal retirement independence separate from business equity."}
  ]'::jsonb,
  "faqs" = '[
    {"question": "Why is inflation such a big factor in retirement planning?", "answer": "Even modest annual inflation steadily reduces what money can buy over 20 to 30 years of retirement. Planning with inflation in mind helps protect your future lifestyle."},
    {"question": "How do Systematic Withdrawal Plans (SWP) help in retirement?", "answer": "An SWP lets you draw a regular monthly amount from your mutual fund investments while the remaining balance stays invested and continues working for you."},
    {"question": "Is it too late to start planning for retirement in my 40s or 50s?", "answer": "No. Starting or refining your plan at 45 or 55 still makes a meaningful difference by clarifying how much to save, how to allocate assets, and when to shift toward stability."},
    {"question": "How do you balance safety and growth after retirement?", "answer": "We typically separate near-term cash needs into safer, liquid options while keeping a portion in balanced growth assets to help your savings keep up with rising living costs."}
  ]'::jsonb,
  "ctaDescription" = 'Talk to our advisors to estimate your retirement needs and build a steady, inflation-aware income plan.'
WHERE "slug" = 'retirement-planning';

-- 6. Ongoing Portfolio Reviews (PRESERVE)
UPDATE "Service"
SET
  "heroImage" = '/images/services/wealth-planning.png',
  "ogImage" = '/images/services/wealth-planning.png',
  "heroImageAlt" = 'Wealth advisor discussing a printed portfolio review with a client couple in a sunlit office',
  "contentHeading" = 'Why Regular Portfolio Reviews Matter',
  "fullDesc" = 'A structured, ongoing review process to keep your investments aligned with changing markets and life milestones. We help spot overlapping funds, drifting risk levels, and unnecessary tax costs so your plan stays on course.',
  "benefits" = '[
    {"icon": "Target", "title": "Clear Performance Tracking", "description": "Regular evaluation of how your funds are performing relative to your goals."},
    {"icon": "RotateCcw", "title": "Disciplined Rebalancing", "description": "Gently trim overweight assets and top up underweighted areas to keep risk in check."},
    {"icon": "Users", "title": "Life-Milestone Alignment", "description": "Adjust your strategy when career, family, or cash-flow needs evolve."},
    {"icon": "TrendingUp", "title": "Cost & Tax Awareness", "description": "Review overlapping holdings, fee drag, and capital gains before making changes."}
  ]'::jsonb,
  "features" = '[
    {"icon": "ClipboardList", "image": "/images/services/wealth-planning.png", "title": "Half-Yearly Portfolio Reviews", "description": "Structured 360-degree review of performance, risk levels, and asset mix."},
    {"icon": "BarChart3", "image": "/images/services/investment-advisory.png", "title": "Overlap & Risk Diagnostics", "description": "Identify duplicate holdings and check how your portfolio behaves in market swings."},
    {"icon": "TrendingUp", "image": "/images/services/tax-planning.png", "title": "Tax-Aware Rebalancing", "description": "Review capital gains and holding periods carefully before adjusting your portfolio."},
    {"icon": "Compass", "image": "/images/services/retirement-planning.png", "title": "Goal & Horizon Recalibration", "description": "Gradually shift asset weights as key family milestones and cash needs draw closer."}
  ]'::jsonb,
  "processHeading" = 'Our Review Process',
  "processSubtext" = 'A calm, structured check-in every six months or whenever your life circumstances change.',
  "whoWeHelpHeading" = 'Who We Help',
  "whoWeHelp" = '[
    {"title": "Investors With Scattered Accounts", "description": "Families holding mutual funds across multiple apps, banks, or past advisors."},
    {"title": "Long-Term Advisory Clients", "description": "Individuals who want disciplined half-yearly reviews rather than reactive market decisions."},
    {"title": "People Seeking a Second Opinion", "description": "Investors unsure whether their current portfolio has too much overlap or hidden fee drag."},
    {"title": "Families Approaching Milestones", "description": "Households preparing for education expenses, property purchases, or retirement within 3–5 years."}
  ]'::jsonb,
  "faqs" = '[
    {"question": "How often should a wealth portfolio be reviewed?", "answer": "For most families, a structured review every six months — plus a check-in after major life or income events — is ideal without over-trading."},
    {"question": "Do I need to move all my investments to Vantage Wealth for a review?", "answer": "No. We can review your existing holdings across brokers and platforms first to help you understand overlaps, costs, and alignment with your goals."},
    {"question": "What does a portfolio overlap check reveal?", "answer": "Many investors own 15–20 mutual funds that actually hold the same top stocks. Consolidating reduces clutter and makes risk easier to manage."},
    {"question": "Will every review lead to buying or selling funds?", "answer": "Not necessarily. If your portfolio is well aligned with your goals and risk comfort, the best decision is often to stay the course."}
  ]'::jsonb,
  "ctaDescription" = 'Schedule a structured portfolio review to check overlaps, risk alignment, and progress toward your goals.'
WHERE "slug" = 'ongoing-portfolio-reviews';

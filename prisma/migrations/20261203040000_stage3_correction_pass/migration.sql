-- Stage 3 Correction Pass: Real newlines (E'...\n\n...'), clean image mapping, deduplicated copy, distinct Who We Help headings, stronger CTAs, and clean office address.

-- 0. Fix double space in BusinessSettings address
UPDATE "BusinessSettings"
SET "address" = 'Gurugram, India'
WHERE "id" = 'default';

-- 1. Risk Management & Insurance Solutions (PROTECT)
UPDATE "Service"
SET
  "heroImage" = '/images/services/wealth-protection-clean.png',
  "thumbnailImage" = '/images/services/wealth-protection-clean.png',
  "ogImage" = '/images/services/wealth-protection-clean.png',
  "fullDesc" = E'Sound financial planning begins with protecting what your family relies on every day. Before focusing on returns, it helps to know that household expenses, home loans, children''s education, and business obligations are adequately covered.\n\nWe review the life and health policies you already hold, point out any gaps or overlaps in straightforward terms, and help you put appropriate protection in place as your family and work responsibilities evolve.',
  "benefits" = '[
    {"icon":"ShieldCheck","title":"Clear Protection Review","description":"Understand what your existing life and health policies actually cover, and where meaningful gaps remain."},
    {"icon":"Compass","title":"Need-Based Recommendations","description":"Guidance shaped by your family''s expenses, loans, and dependants rather than generic cover multiples."},
    {"icon":"Briefcase","title":"Personal & Business Continuity","description":"Considerations for both household income protection and key business or partnership responsibilities."},
    {"icon":"RotateCcw","title":"Life-Stage Updates","description":"Revisit your cover after marriage, children, a home purchase, or a change in business commitments."}
  ]'::jsonb,
  "features" = '[
    {"icon":"ShieldCheck","image":"/images/services/chess-king.png","title":"Term Life Protection","description":"Pure life cover sized around your household''s ongoing living costs, loans, and long-term family responsibilities."},
    {"icon":"Users","image":"/images/services/health-protection.png","title":"Family Health & Critical Care","description":"Health cover designed around rising medical costs so hospitalisation does not disturb your long-term savings."},
    {"icon":"Briefcase","image":"/images/services/business-finance.png","title":"Business & Key Person Cover","description":"Practical protection considerations for business owners, partners, and key contributors."},
    {"icon":"Lock","image":"/images/services/loans.png","title":"Loan & Asset Protection","description":"Aligning cover with major liabilities such as home loans and property commitments."}
  ]'::jsonb,
  "processSubtext" = 'A structured look at what you already have and what your family genuinely needs.',
  "whoWeHelpHeading" = 'Families & Business Owners We Protect',
  "whoWeHelp" = '[
    {"title":"Young & Growing Families","description":"Parents putting dependable cover in place for household expenses, loans, and education plans."},
    {"title":"Corporate Executives","description":"Earners checking whether employer-provided health or life cover is enough on its own."},
    {"title":"Founders & Co-Partners","description":"Business owners separating family protection from enterprise obligations and partner reliance."},
    {"title":"Existing Policyholders","description":"Individuals looking to simplify scattered policies and replace outdated cover limits."}
  ]'::jsonb,
  "ctaHeading" = 'Safeguard Your Family''s Financial Commitments'
WHERE "id" = 'srv_risk_management_insurance';

-- 2. Investment Solutions & Portfolio Advisory (PERFORM)
UPDATE "Service"
SET
  "thumbnailImage" = '/images/services/investment-advisory-clean.png',
  "heroSubtext" = 'Bring structure to your portfolio with practical guidance across mutual funds, Specialised Investment Funds (SIFs), PMS, and AIFs, aligned with your horizon and comfort with risk.',
  "fullDesc" = E'Good investing rarely comes from reacting to daily market headlines. It starts with understanding what your money needs to do for you, how soon you may need access to it, and how much volatility you are comfortable living with.\n\nWe bring your existing holdings into one consolidated view and help you select suitable investment structures — from diversified mutual funds to specialised vehicles like SIFs, PMS, and AIFs where eligible and appropriate.',
  "benefits" = '[
    {"icon":"Target","title":"Goal & Horizon Alignment","description":"Match each investment to a clear purpose, time horizon, and liquidity requirement."},
    {"icon":"Layers","title":"Disciplined Diversification","description":"Spread investments sensibly across equity, debt, and multi-asset categories rather than chasing recent winners."},
    {"icon":"TrendingUp","title":"Transparent Comparisons","description":"Understand how different investment options work, their risks, and their costs before committing capital."},
    {"icon":"RotateCcw","title":"Ongoing Portfolio Tracking","description":"Monitor progress over time and rebalance when your life or portfolio mix shifts."}
  ]'::jsonb,
  "features" = '[
    {"icon":"TrendingUp","image":"/images/services/investment-advisory-clean.png","title":"Mutual Funds","description":"Core equity, debt, and hybrid funds suited for long-term wealth building and systematic investing."},
    {"icon":"Sprout","image":"/images/services/retirement-bench.png","title":"Specialised Investment Funds (SIFs)","description":"Structured strategies designed for investors seeking differentiated asset allocation subject to suitability."},
    {"icon":"Briefcase","image":"/images/services/wealth-planning.png","title":"Portfolio Management Services (PMS)","description":"Concentrated, actively managed mandates for eligible investors looking for tailored equity exposure."},
    {"icon":"Layers","image":"/images/services/alternative-investments.png","title":"Alternative Investment Funds (AIFs)","description":"Regulated alternative strategies across private credit and equity for qualifying investors."}
  ]'::jsonb,
  "whoWeHelpHeading" = 'Investors We Work With',
  "whoWeHelp" = '[
    {"title":"Professionals Building Corpus","description":"Individuals turning monthly surpluses or bonuses into disciplined, goal-linked portfolios."},
    {"title":"Entrepreneurs & Promoters","description":"Founders deploying surplus business capital across liquid and long-term investment avenues."},
    {"title":"Multi-Platform Investors","description":"Households with mutual funds spread across multiple apps who want one organised strategy."},
    {"title":"Eligible HNI Investors","description":"Clients evaluating PMS or AIF allocations alongside a core mutual fund portfolio."}
  ]'::jsonb,
  "ctaHeading" = 'Build a Disciplined Investment Portfolio',
  "ctaDescription" = 'Discuss your financial goals, horizon, and existing investments with our advisory team.'
WHERE "id" = 'srv_investment_solutions';

-- 3. Strategic Financing & Liability Solutions (PERFORM)
UPDATE "Service"
SET
  "fullDesc" = E'Taking a loan or refinancing an existing one affects far more than an interest rate. It shapes your monthly cash flow, emergency buffer, and ability to stay invested during important life stages.\n\nWe help you review existing liabilities, compare home loans, loan against property, balance transfers, and business finance options, and coordinate smoothly with established banks and lending institutions.',
  "features" = '[
    {"icon":"Home","image":"/images/services/home-mortgage.png","title":"Home Loans & Mortgage Financing","description":"Evaluating housing finance structures, tenure choices, and EMI comfort for new purchases or construction."},
    {"icon":"Key","image":"/images/services/alternative-investments.png","title":"Loan Against Property (LAP)","description":"Assessing property-backed credit facilities for personal milestones or long-term capital needs."},
    {"icon":"RotateCcw","image":"/images/services/tax-planning.png","title":"Balance Transfers & Consolidation","description":"Reviewing existing loans to check whether shifting lenders or consolidating debt reduces interest outgo."},
    {"icon":"Briefcase","image":"/images/services/business-finance.png","title":"Business & Working Capital Finance","description":"Evaluating working capital and business credit lines aligned with operating cash cycles."}
  ]'::jsonb,
  "whoWeHelpHeading" = 'Borrowers & Property Owners We Support',
  "whoWeHelp" = '[
    {"title":"Home Buyers","description":"Families comparing home loan tenures, fixed-vs-floating options, and EMI comfort before buying."},
    {"title":"Existing Borrowers","description":"Property owners checking whether a balance transfer or debt consolidation makes financial sense."},
    {"title":"Asset Owners Seeking Liquidity","description":"Individuals evaluating Loan Against Property rather than disturbing long-term investments."},
    {"title":"Growing Businesses","description":"Entrepreneurs structuring working capital or term finance cleanly alongside personal finances."}
  ]'::jsonb,
  "ctaHeading" = 'Align Your Borrowing With Your Financial Plan',
  "ctaButtonText" = 'Explore Your Financing Options'
WHERE "id" = 'srv_strategic_financing';

-- 4. Tax Advisory & Tax Compliance (PERFORM)
UPDATE "Service"
SET
  "heroSubtext" = 'Coordinate personal tax planning, investment capital gains reviews, and income tax return preparation smoothly alongside qualified tax professionals.',
  "fullDesc" = E'Tax decisions often go wrong when they are left for the last week of March. Buying or redeeming investments, selling property, or exercising ESOPs all carry tax consequences that are easier to manage when planned ahead.\n\nAt Vantage Wealth, we help you look at personal and investment-related tax considerations throughout the year and coordinate seamlessly with qualified tax professionals for formal tax opinions, return preparation, and statutory filings.',
  "benefits" = '[
    {"icon":"FileText","title":"Year-Round Planning","description":"Look ahead at income, deductions, and investment timelines rather than rushing before filing deadlines."},
    {"icon":"TrendingUp","title":"Capital Gains Visibility","description":"Understand holding periods and potential capital gains before redeeming mutual funds, shares, or property."},
    {"icon":"Users","title":"CA & Advisor Coordination","description":"We work alongside your existing Chartered Accountant or connect you with independent tax practitioners."},
    {"icon":"CheckCircle2","title":"Organised Documentation","description":"Keep capital gains statements, AIS/TIS records, and tax-related investment proofs structured."}
  ]'::jsonb,
  "features" = '[
    {"icon":"User","image":"/images/services/investment-advisory-clean.png","title":"Personal Tax Planning","description":"Reviewing salary structure, eligible deductions, and regime choices in straightforward terms."},
    {"icon":"TrendingUp","image":"/images/services/retirement-bench.png","title":"Investment & Capital Gains Review","description":"Planning redemption timing, holding periods, and portfolio switches with tax impact in mind."},
    {"icon":"ClipboardList","image":"/images/services/wealth-planning.png","title":"Return Preparation Coordination","description":"Organising financial statements and coordinating income tax return preparation with your CA or filing partner."},
    {"icon":"Briefcase","image":"/images/services/business-finance.png","title":"Executive & Business Alignment","description":"Coordinating personal investment tax considerations alongside ESOPs, bonuses, or business drawings."}
  ]'::jsonb,
  "processSubtext" = 'Forward-looking tax coordination paired with independent professional execution for filings and compliance.',
  "processSteps" = '[
    {"step":1,"title":"Income & Gains Overview","description":"Review your salary, business income, investments, and any planned asset sales for the year."},
    {"step":2,"title":"Decision Planning","description":"Discuss timing, holding periods, and lawful tax-planning considerations before executing changes."},
    {"step":3,"title":"Statement Compilation","description":"Collate capital gains reports, interest summaries, and investment proofs cleanly."},
    {"step":4,"title":"Filing Coordination","description":"Coordinate return preparation and statutory compliance smoothly with your Chartered Accountant."}
  ]'::jsonb,
  "whoWeHelpHeading" = 'Individuals & Families We Advise',
  "whoWeHelp" = '[
    {"title":"Senior Salaried Executives","description":"Earners balancing regime choices, bonuses, ESOPs, and investment capital gains."},
    {"title":"Investors & Property Sellers","description":"Families planning mutual fund redemptions or real estate sales with better visibility on tax impact."},
    {"title":"Consultants & Founders","description":"Self-employed professionals aligning personal tax planning with their business Chartered Accountant."},
    {"title":"Families Seeking Clean Records","description":"Households wanting organised year-end statements for smooth annual return filing."}
  ]'::jsonb,
  "ctaHeading" = 'Plan Your Tax & Investment Decisions Ahead',
  "ctaButtonText" = 'Request a Tax Planning Consultation'
WHERE "id" = 'srv_tax_advisory';

-- 5. Retirement Planning (PRESERVE)
UPDATE "Service"
SET
  "heroSubtext" = 'Build a practical roadmap for financial independence — estimating future expenses, planning your corpus, and structuring steady retirement income.',
  "fullDesc" = E'Retirement is not a single date — it is a long, rewarding chapter that deserves steady, predictable cash flow. Estimating what life will cost twenty or thirty years from now can feel abstract, which is why breaking it into clear steps makes such a difference.\n\nWe help you assess your current savings, project realistic living and healthcare expenses taking inflation into account, and structure a sensible mix of growth, debt strategies, Systematic Withdrawal Plans (SWPs), and annuities.',
  "features" = '[
    {"icon":"Armchair","image":"/images/services/retirement-bench.png","title":"Retirement Readiness & Corpus Planning","description":"Assessing existing savings, EPF/PPF/NPS balances, and ongoing contributions against future needs."},
    {"icon":"TrendingUp","image":"/images/services/wealth-planning.png","title":"Systematic Withdrawal Plans (SWPs)","description":"Structuring regular monthly withdrawals from mutual funds while keeping remaining capital invested."},
    {"icon":"ShieldCheck","image":"/images/services/fixed-income-annuity.png","title":"Debt Strategies & Annuities","description":"Using fixed-income options and annuity structures to establish a steady, predictable income base."},
    {"icon":"Compass","image":"/images/services/health-protection.png","title":"Healthcare & Contingency Buffers","description":"Setting aside dedicated liquid reserves for medical and family needs without disturbing core income."}
  ]'::jsonb,
  "processSubtext" = 'A steady, step-by-step approach from building your corpus to generating reliable retirement income.',
  "whoWeHelpHeading" = 'Who Benefits From Retirement Planning',
  "whoWeHelp" = '[
    {"title":"Mid-Career Earners (35–50)","description":"Professionals building retirement savings steadily alongside home loans and children''s education."},
    {"title":"Pre-Retirees (50–60)","description":"Individuals preparing the transition from a monthly salary to a structured retirement income plan."},
    {"title":"Retirees & Senior Couples","description":"Families organising SWPs, fixed income, and liquidity buffers for dependable monthly cash flow."},
    {"title":"Independent Business Owners","description":"Founders building personal retirement independence outside of business equity."}
  ]'::jsonb
WHERE "id" = 'srv_retirement_planning';

-- 6. Ongoing Portfolio Reviews (PRESERVE)
UPDATE "Service"
SET
  "fullDesc" = E'Over the years, many families accumulate mutual funds, deposits, and policies across different platforms and advisors. Without regular check-ins, portfolios often develop hidden overlap, drift away from your intended risk level, or carry unnecessary costs.\n\nOur ongoing portfolio reviews bring everything into one clear view, helping you understand what you own, assess liquidity and concentration, and decide whether any rebalancing is needed.',
  "benefits" = '[
    {"icon":"ClipboardList","title":"Consolidated Assessment","description":"See all your existing mutual funds and holdings together instead of piecing together separate apps."},
    {"icon":"BarChart3","title":"Overlap & Concentration Check","description":"Identify duplicate funds or over-exposure to a single sector, asset class, or issuer."},
    {"icon":"TrendingUp","title":"Cost & Liquidity Awareness","description":"Review expense ratios, exit loads, and how easily funds can be accessed when needed."},
    {"icon":"RotateCcw","title":"Measured Rebalancing","description":"Decide objectively when to trim, hold, or redirect money rather than reacting to market swings."}
  ]'::jsonb,
  "features" = '[
    {"icon":"ClipboardList","image":"/images/services/investment-advisory-clean.png","title":"Consolidated Portfolio Review","description":"Half-yearly check-ins covering asset mix, goal progress, and overall risk balance."},
    {"icon":"BarChart3","image":"/images/services/investment-advisory-hero.png","title":"Allocation & Overlap Diagnostics","description":"Checking equity-debt balance, scheme duplication, and portfolio concentration."},
    {"icon":"TrendingUp","image":"/images/services/tax-planning.png","title":"Cost, Tax & Liquidity Check","description":"Reviewing fund costs, holding periods, and capital gains implications before making changes."},
    {"icon":"Compass","image":"/images/services/portfolio-milestones.png","title":"Event-Driven Reviews","description":"Dedicated strategy discussions around job changes, bonuses, property sales, or family milestones."}
  ]'::jsonb,
  "processSubtext" = 'A structured check-in every six months, plus timely reviews whenever life changes.',
  "processSteps" = '[
    {"step":1,"title":"Holdings Consolidation","description":"Gather current statements across your accounts into one clear portfolio summary."},
    {"step":2,"title":"Allocation & Cost Check","description":"Review asset allocation drift, scheme overlap, liquidity, and ongoing costs."},
    {"step":3,"title":"Advisor Discussion","description":"Walk through what is working well, what has shifted, and whether adjustments are warranted."},
    {"step":4,"title":"Measured Execution","description":"Implement agreed rebalancing steps carefully with tax and exit-load considerations in mind."}
  ]'::jsonb,
  "whoWeHelpHeading" = 'Clients Who Use Ongoing Reviews',
  "whoWeHelp" = '[
    {"title":"Multi-Account Families","description":"Households holding funds across multiple apps, banks, or past advisors without one unified view."},
    {"title":"Long-Term Advisory Clients","description":"Individuals who prefer scheduled half-yearly reviews over reactive market decisions."},
    {"title":"Second-Opinion Seekers","description":"Investors wanting an objective check on portfolio overlap, risk levels, and ongoing costs."},
    {"title":"Families Approaching Milestones","description":"Households preparing for education expenses, property purchases, or retirement within 3–5 years."}
  ]'::jsonb
WHERE "id" = 'srv_ongoing_portfolio_reviews';

-- Stage 3: Content Refinement, SEO Refinement & Image Mapping for all 6 Vantage Wealth Services

-- 1. Risk Management & Insurance Solutions (PROTECT)
UPDATE "Service"
SET
  "shortDesc" = 'Assess life, health, and liability protection needs so your family''s financial responsibilities and assets remain well supported.',
  "heroHeading" = 'Protect What Matters Most.',
  "heroSubtext" = 'Understand your existing life and health cover, identify practical protection gaps, and put sensible safeguards in place for your family and business.',
  "heroImage" = '/images/services/wealth-protection.png',
  "heroImageAlt" = 'Family walking together in warm evening light representing financial protection and peace of mind',
  "thumbnailImage" = '/images/services/wealth-protection.png',
  "ogImage" = '/images/services/wealth-protection.png',
  "contentHeading" = 'Protection Built Around Real Family Commitments',
  "fullDesc" = 'Sound financial planning starts with protecting what your family depends on every day. Before focusing on returns, it helps to know that household expenses, home loans, children''s education, and business obligations are thoughtfully covered.\n\nWe review the life and health policies you already hold, highlight any gaps or overlaps in plain language, and help you put appropriate protection in place as your family and work responsibilities grow.',
  "benefits" = '[
    {"icon":"ShieldCheck","title":"Clear Protection Review","description":"Understand what your existing life and health policies actually cover, and where meaningful gaps remain."},
    {"icon":"Compass","title":"Need-Based Recommendations","description":"Guidance shaped by your family''s expenses, loans, and dependants rather than generic cover multiples."},
    {"icon":"Briefcase","title":"Personal & Business Continuity","description":"Considerations for both household income protection and key business or partnership responsibilities."},
    {"icon":"RotateCcw","title":"Life-Stage Updates","description":"Review your cover calmly after marriage, children, a home purchase, or a change in business commitments."}
  ]'::jsonb,
  "features" = '[
    {"icon":"ShieldCheck","image":"/images/services/wealth-protection.png","title":"Term Life Protection","description":"Pure life cover sized around your household''s ongoing living costs, loans, and long-term family responsibilities."},
    {"icon":"Users","image":"/images/services/family-wealth-legacy.png","title":"Family Health & Critical Care","description":"Health cover designed around rising medical costs so hospitalisation does not disturb your long-term savings."},
    {"icon":"Briefcase","image":"/images/services/chess-king.png","title":"Business & Key Person Cover","description":"Practical protection considerations for business owners, partners, and key contributors."},
    {"icon":"Lock","image":"/images/services/loans.png","title":"Loan & Asset Protection","description":"Aligning cover with major liabilities such as home loans and property commitments."}
  ]'::jsonb,
  "processHeading" = 'How We Review Your Protection',
  "processSubtext" = 'A calm, structured look at what you already have and what your family genuinely needs.',
  "processSteps" = '[
    {"step":1,"title":"Policy & Liability Review","description":"Review your existing life and health policies alongside current loans and household commitments."},
    {"step":2,"title":"Gap Assessment","description":"Estimate the cover required to support family living expenses and key milestones."},
    {"step":3,"title":"Suitable Cover Options","description":"Compare straightforward, suitable policy structures with established insurers."},
    {"step":4,"title":"Ongoing Check-Ins","description":"Revisit your protection periodically as income, dependants, and liabilities change."}
  ]'::jsonb,
  "whoWeHelpHeading" = 'Who This Helps',
  "whoWeHelp" = '[
    {"title":"Young & Growing Families","description":"Parents putting dependable cover in place for household expenses, loans, and education plans."},
    {"title":"Salaried Professionals","description":"Earners checking whether employer-provided health or life cover is enough on its own."},
    {"title":"Business Owners & Partners","description":"Founders separating family protection from business obligations and partner reliance."},
    {"title":"Existing Policyholders","description":"Individuals looking to simplify scattered policies and check for outdated cover limits."}
  ]'::jsonb,
  "faqs" = '[
    {"question":"How much term life cover does a family usually need?","answer":"Rather than relying on a rough rule of thumb, we look at your household''s annual expenses, outstanding loans, future goals such as children''s education, and existing savings to arrive at a practical figure."},
    {"question":"Is employer health insurance enough for my family?","answer":"Employer cover is a helpful start, but it is tied to your job and often has lower limits or sub-limits. Having an independent family health policy gives continuity even if you change jobs or start something of your own."},
    {"question":"Does Vantage Wealth issue insurance policies directly?","answer":"No. Vantage Wealth is not an insurance company. We assess your protection requirements and help coordinate suitable policies from established, regulated insurers."},
    {"question":"When should I review my existing insurance policies?","answer":"It is sensible to review your cover every one to two years, or whenever your life changes — such as marriage, having a child, taking a home loan, or expanding a business."}
  ]'::jsonb,
  "ctaHeading" = 'Review Your Family''s Protection With Clarity',
  "ctaDescription" = 'Speak with our advisory team for a calm, practical review of your life, health, and liability cover.',
  "ctaButtonText" = 'Schedule a Protection Review',
  "ctaButtonUrl" = '/consultation?service=risk-management-insurance',
  "seoTitle" = 'Risk Management & Insurance Advisory India | Vantage Wealth',
  "seoDescription" = 'Assess life insurance, health cover, and protection gaps for your family and business with Vantage Wealth''s practical risk management advisory.'
WHERE "id" = 'srv_risk_management_insurance';

-- 2. Investment Solutions & Portfolio Advisory (PERFORM)
UPDATE "Service"
SET
  "shortDesc" = 'Plan your investments around clear financial goals, time horizons, and liquidity needs across mutual funds, SIFs, PMS, and AIFs.',
  "heroHeading" = 'Investment Decisions Built Around Your Goals.',
  "heroSubtext" = 'Bring structure to your portfolio with plain-language guidance across mutual funds, Specialised Investment Funds (SIFs), PMS, and AIFs, aligned with your horizon and comfort with risk.',
  "heroImage" = '/images/services/investment-advisory-hero.png',
  "heroImageAlt" = 'Laptop displaying structured portfolio charts alongside desk greenery in a calm advisory workspace',
  "thumbnailImage" = '/images/services/investment-advisory.png',
  "ogImage" = '/images/services/investment-advisory-hero.png',
  "contentHeading" = 'Thoughtful Investing Without the Noise',
  "fullDesc" = 'Good investing rarely comes from reacting to daily market headlines. It starts with understanding what your money needs to do for you, how soon you may need access to it, and how much volatility you are comfortable living with.\n\nWe help you view your existing holdings in one place and choose suitable investment structures — from diversified mutual funds to specialised vehicles like SIFs, PMS, and AIFs where eligible and appropriate.',
  "benefits" = '[
    {"icon":"Target","title":"Goal & Horizon Clarity","description":"Match each investment to a clear purpose, time horizon, and liquidity requirement."},
    {"icon":"Layers","title":"Thoughtful Diversification","description":"Spread investments sensibly across equity, debt, and multi-asset categories rather than chasing recent winners."},
    {"icon":"TrendingUp","title":"Plain-Language Guidance","description":"Understand how different investment options work, their risks, and their costs before committing capital."},
    {"icon":"RotateCcw","title":"Disciplined Ongoing Reviews","description":"Track progress calmly over time and rebalance when your life or portfolio mix shifts."}
  ]'::jsonb,
  "features" = '[
    {"icon":"TrendingUp","image":"/images/services/investment-advisory.png","title":"Mutual Funds","description":"Core equity, debt, and hybrid funds suited for long-term wealth building and systematic investing."},
    {"icon":"Sprout","image":"/images/services/investment-advisory-hero.png","title":"Specialised Investment Funds (SIFs)","description":"Structured strategies designed for investors seeking differentiated asset allocation subject to suitability."},
    {"icon":"Briefcase","image":"/images/services/wealth-planning.png","title":"Portfolio Management Services (PMS)","description":"Concentrated, actively managed mandates for eligible investors looking for tailored equity exposure."},
    {"icon":"Layers","image":"/images/services/family-wealth-legacy.png","title":"Alternative Investment Funds (AIFs)","description":"Regulated alternative strategies across private credit and equity for qualifying investors."}
  ]'::jsonb,
  "processHeading" = 'How We Build Your Investment Plan',
  "processSubtext" = 'A structured process centred on your goals, liquidity needs, and long-term comfort.',
  "processSteps" = '[
    {"step":1,"title":"Goal & Liquidity Mapping","description":"Clarify what you are investing for, when you need the money, and your comfort with market swings."},
    {"step":2,"title":"Existing Portfolio Review","description":"Consolidate current holdings to check asset mix, overlap, and costs."},
    {"step":3,"title":"Portfolio Structuring","description":"Select suitable mutual funds or, where eligible, SIF, PMS, or AIF options."},
    {"step":4,"title":"Periodic Monitoring","description":"Review performance against your goals and adjust as circumstances evolve."}
  ]'::jsonb,
  "whoWeHelpHeading" = 'Who This Helps',
  "whoWeHelp" = '[
    {"title":"Salaried & Senior Professionals","description":"Individuals turning monthly surpluses or bonuses into disciplined, goal-linked portfolios."},
    {"title":"Business Owners & Families","description":"Founders deploying surplus capital thoughtfully across liquid and long-term investment avenues."},
    {"title":"Investors With Scattered Holdings","description":"Households with multiple mutual funds and accounts who want one clear, organised strategy."},
    {"title":"Eligible HNI Investors","description":"Clients evaluating PMS or AIF allocations alongside a core mutual fund portfolio."}
  ]'::jsonb,
  "faqs" = '[
    {"question":"How do you decide between mutual funds, SIFs, PMS, and AIFs?","answer":"Mutual funds form the core for most investors due to diversification and liquidity. SIFs, PMS, and AIFs are considered only when your investment size, horizon, risk appetite, and eligibility align with their structure."},
    {"question":"Do you recommend individual stocks or short-term trading ideas?","answer":"No. We focus on structured, well-diversified investment vehicles aligned to medium- and long-term financial goals rather than short-term stock tips."},
    {"question":"Can you assess the mutual funds and investments I already hold?","answer":"Yes. We regularly start by reviewing existing holdings to identify duplicate schemes, uneven asset allocation, or misaligned risk."},
    {"question":"Are investment returns guaranteed?","answer":"No. Market-linked investments fluctuate over time and returns cannot be guaranteed. We manage uncertainty through diversification, realistic time horizons, and periodic reviews."}
  ]'::jsonb,
  "ctaHeading" = 'Plan Your Portfolio With Clarity',
  "ctaDescription" = 'Discuss your goals, horizon, and existing investments with our advisory team.',
  "ctaButtonText" = 'Request Portfolio Consultation',
  "ctaButtonUrl" = '/consultation?service=investment-solutions',
  "seoTitle" = 'Investment Solutions & Portfolio Advisory India | Vantage Wealth',
  "seoDescription" = 'Goal-based portfolio advisory across mutual funds, SIFs, PMS, and AIFs in India, aligned with your horizon and risk profile.'
WHERE "id" = 'srv_investment_solutions';

-- 3. Strategic Financing & Liability Solutions (PERFORM)
UPDATE "Service"
SET
  "shortDesc" = 'Evaluate home loans, loan against property, balance transfers, and business finance in the context of your wider cash flow and commitments.',
  "heroHeading" = 'Financing Solutions That Support Your Plans.',
  "heroSubtext" = 'Make informed borrowing and refinancing decisions across home loans, mortgage finance, and business credit without straining your long-term investments.',
  "heroImage" = '/images/services/loans.png',
  "heroImageAlt" = 'Modern residential property in warm golden hour light representing home loans and mortgage financing',
  "thumbnailImage" = '/images/services/loans.png',
  "ogImage" = '/images/services/loans.png',
  "contentHeading" = 'Borrowing Decisions Viewed Alongside Your Wealth',
  "fullDesc" = 'Taking a loan or refinancing an existing one affects far more than an interest rate. It shapes your monthly cash flow, emergency buffer, and ability to stay invested during important life stages.\n\nWe help you review existing liabilities, compare home loans, loan against property, balance transfers, and business finance options, and coordinate smoothly with established banks and lending institutions.',
  "benefits" = '[
    {"icon":"Home","title":"Cash-Flow Alignment","description":"Structure loan tenures and EMIs so repayments sit comfortably alongside household savings and goals."},
    {"icon":"TrendingUp","title":"Transparent Comparisons","description":"Compare interest structures, processing charges, and prepayment terms across established lenders."},
    {"icon":"Layers","title":"Liability Consolidation","description":"Review scattered high-cost loans to see whether refinancing or consolidation improves monthly flexibility."},
    {"icon":"ShieldCheck","title":"Integrated Wealth Context","description":"Understand how borrowing interacts with your liquidity reserves, tax position, and long-term assets."}
  ]'::jsonb,
  "features" = '[
    {"icon":"Home","image":"/images/services/loans.png","title":"Home Loans & Mortgage Financing","description":"Evaluating housing finance structures, tenure choices, and EMI comfort for new purchases or construction."},
    {"icon":"Key","image":"/images/services/wealth-protection.png","title":"Loan Against Property (LAP)","description":"Assessing property-backed credit facilities for personal milestones or long-term capital needs."},
    {"icon":"RotateCcw","image":"/images/services/tax-planning.png","title":"Balance Transfers & Consolidation","description":"Reviewing existing loans to check whether shifting lenders or consolidating debt reduces interest outgo."},
    {"icon":"Briefcase","image":"/images/services/chess-king.png","title":"Business & Working Capital Finance","description":"Evaluating working capital and business credit lines aligned with operating cash cycles."}
  ]'::jsonb,
  "processHeading" = 'How We Evaluate Financing Options',
  "processSubtext" = 'A practical look at your borrowing needs, repayment capacity, and lender options.',
  "processSteps" = '[
    {"step":1,"title":"Liability & Cash-Flow Review","description":"Review existing loans, interest rates, remaining tenures, and monthly household cash flow."},
    {"step":2,"title":"Structure Comparison","description":"Compare suitable financing or balance-transfer options across established banking and lending partners."},
    {"step":3,"title":"Lender Coordination","description":"Help prepare documentation and coordinate terms with lending institutions."},
    {"step":4,"title":"Ongoing Liability Check-Ins","description":"Revisit interest rates and prepayment options periodically as income or rates change."}
  ]'::jsonb,
  "whoWeHelpHeading" = 'Who This Helps',
  "whoWeHelp" = '[
    {"title":"Home Buyers","description":"Families comparing home loan tenures, fixed-vs-floating options, and EMI comfort before buying."},
    {"title":"Existing Borrowers","description":"Property owners checking whether a balance transfer or debt consolidation makes financial sense."},
    {"title":"Property Owners Seeking Liquidity","description":"Individuals evaluating Loan Against Property rather than disturbing long-term investments."},
    {"title":"Business Owners","description":"Entrepreneurs structuring working capital or term finance cleanly alongside personal finances."}
  ]'::jsonb,
  "faqs" = '[
    {"question":"Is Vantage Wealth a bank or direct lender?","answer":"No. Vantage Wealth is a wealth advisory firm, not a bank or NBFC. We help you evaluate suitable financing structures and coordinate with established lending institutions."},
    {"question":"Can you guarantee loan approval or a specific interest rate?","answer":"No. Final credit approval, sanctioned limits, and interest rates are always determined by the lending institution based on your credit profile, income, and documentation."},
    {"question":"When is a home loan balance transfer worth considering?","answer":"A balance transfer is usually worth reviewing when there is a meaningful difference in interest rates, enough remaining loan tenure, and the switching costs are lower than the potential interest savings."},
    {"question":"Why review loans as part of wealth advisory?","answer":"EMIs directly affect how much you can save and how resilient your cash flow is. Reviewing assets and liabilities together helps keep borrowing manageable."}
  ]'::jsonb,
  "ctaHeading" = 'Evaluate Your Financing & Liability Options',
  "ctaDescription" = 'Speak with our team to review an existing loan, balance transfer, or upcoming financing requirement.',
  "ctaButtonText" = 'Discuss Financing Options',
  "ctaButtonUrl" = '/consultation?service=strategic-financing',
  "seoTitle" = 'Strategic Financing, Home Loans & Liability Advisory | Vantage Wealth',
  "seoDescription" = 'Evaluate home loans, loan against property, balance transfers, debt consolidation, and business finance in context with Vantage Wealth.'
WHERE "id" = 'srv_strategic_financing';

-- 4. Tax Advisory & Tax Compliance (PERFORM)
UPDATE "Service"
SET
  "shortDesc" = 'Plan personal and investment tax decisions with greater clarity, coordinating capital gains reviews and return filing with qualified tax professionals.',
  "heroHeading" = 'Make Your Tax Decisions With Greater Clarity.',
  "heroSubtext" = 'Coordinate personal tax planning, investment capital gains considerations, and income tax return preparation smoothly alongside qualified tax professionals.',
  "heroImage" = '/images/services/tax-planning.png',
  "heroImageAlt" = 'Advisory desk with financial documents and fountain pen representing structured tax planning',
  "thumbnailImage" = '/images/services/tax-planning.png',
  "ogImage" = '/images/services/tax-planning.png',
  "contentHeading" = 'Tax Awareness Integrated With Your Financial Plan',
  "fullDesc" = 'Tax decisions often go wrong when they are left for the last week of March. Buying or redeeming investments, selling property, or exercising ESOPs all carry tax consequences that are easier to manage when planned ahead.\n\nAt Vantage Wealth, we help you look at personal and investment-related tax considerations throughout the year and coordinate seamlessly with qualified Chartered Accountants and tax professionals for formal tax opinions, return preparation, and statutory filings.',
  "benefits" = '[
    {"icon":"FileText","title":"Year-Round Planning","description":"Look ahead at income, deductions, and investment timelines rather than rushing before filing deadlines."},
    {"icon":"TrendingUp","title":"Capital Gains Clarity","description":"Understand holding periods and potential capital gains before redeeming mutual funds, shares, or property."},
    {"icon":"Users","title":"CA & Professional Coordination","description":"We work alongside your existing Chartered Accountant or coordinate with qualified tax professionals."},
    {"icon":"CheckCircle2","title":"Organised Documentation","description":"Keep capital gains statements, AIS/TIS records, and tax-related investment proofs structured."}
  ]'::jsonb,
  "features" = '[
    {"icon":"User","image":"/images/services/tax-planning.png","title":"Personal Tax Planning","description":"Reviewing salary structure, eligible deductions, and regime choices in plain language."},
    {"icon":"TrendingUp","image":"/images/services/investment-advisory.png","title":"Investment & Capital Gains Review","description":"Planning redemption timing, holding periods, and portfolio switches with tax impact in mind."},
    {"icon":"ClipboardList","image":"/images/services/wealth-planning.png","title":"Return Preparation Coordination","description":"Organising financial statements and coordinating income tax return preparation with qualified tax professionals."},
    {"icon":"Briefcase","image":"/images/services/investment-advisory-hero.png","title":"Executive & Business Alignment","description":"Coordinating personal investment tax considerations alongside ESOPs, bonuses, or business drawings."}
  ]'::jsonb,
  "processHeading" = 'How We Coordinate Tax Planning',
  "processSubtext" = 'Clear forward planning paired with qualified professional execution for filings and compliance.',
  "processSteps" = '[
    {"step":1,"title":"Income & Gains Overview","description":"Review your salary, business income, investments, and any planned asset sales for the year."},
    {"step":2,"title":"Decision Planning","description":"Discuss timing, holding periods, and lawful tax-planning considerations before executing changes."},
    {"step":3,"title":"Statement Compilation","description":"Collate capital gains reports, interest summaries, and investment proofs cleanly."},
    {"step":4,"title":"Professional Filing Support","description":"Coordinate return preparation and statutory compliance with qualified tax professionals."}
  ]'::jsonb,
  "whoWeHelpHeading" = 'Who This Helps',
  "whoWeHelp" = '[
    {"title":"Salaried Professionals & Executives","description":"Earners balancing regime choices, bonuses, ESOPs, and investment capital gains."},
    {"title":"Active Investors & Property Sellers","description":"Families planning mutual fund redemptions or real estate sales with clearer visibility on tax impact."},
    {"title":"Business Owners & Consultants","description":"Individuals coordinating personal tax planning with their business Chartered Accountant."},
    {"title":"Families Seeking Organised Filings","description":"Households wanting clean records and dependable coordination with qualified tax professionals."}
  ]'::jsonb,
  "faqs" = '[
    {"question":"Does Vantage Wealth file income tax returns directly as a Chartered Accountant firm?","answer":"No. Vantage Wealth is a wealth advisory firm, not a CA practice. We help with personal and investment-related tax planning and coordinate return preparation and formal filings with qualified tax professionals."},
    {"question":"Can you work with my existing Chartered Accountant?","answer":"Yes. Many of our clients already work with a CA for business or personal filings. We gladly share organised investment and capital gains reports so your CA has everything needed."},
    {"question":"How is tax planning different from tax filing?","answer":"Tax filing records what has already happened during the financial year. Tax planning happens beforehand — helping you understand holding periods, capital gains impact, and eligible deductions before making decisions."},
    {"question":"Do you guarantee specific tax savings?","answer":"No. Tax outcomes depend on prevailing tax laws, your individual income profile, and the decisions you choose to take. Our role is to help you understand options clearly and stay compliant."}
  ]'::jsonb,
  "ctaHeading" = 'Bring Clarity to Your Tax & Investment Decisions',
  "ctaDescription" = 'Speak with our advisory team to review your investment tax considerations and coordinate cleanly for the year ahead.',
  "ctaButtonText" = 'Discuss Your Tax Plan',
  "ctaButtonUrl" = '/consultation?service=tax-advisory',
  "seoTitle" = 'Tax Advisory & Compliance Coordination India | Vantage Wealth',
  "seoDescription" = 'Personal tax planning, capital gains considerations, and income tax filing coordination with qualified tax professionals at Vantage Wealth.'
WHERE "id" = 'srv_tax_advisory';

-- 5. Retirement Planning (PRESERVE)
UPDATE "Service"
SET
  "shortDesc" = 'Estimate future living needs, assess retirement readiness, and structure dependable income through SWPs, debt strategies, and annuities.',
  "heroHeading" = 'Prepare Today for the Retirement You Envision.',
  "heroSubtext" = 'Build a calm, practical roadmap for financial independence — estimating future expenses, planning your corpus, and structuring steady retirement income.',
  "heroImage" = '/images/services/retirement-planning.png',
  "heroImageAlt" = 'Couple enjoying a peaceful retirement together on a sunlit garden terrace',
  "thumbnailImage" = '/images/services/retirement-planning.png',
  "ogImage" = '/images/services/retirement-planning.png',
  "contentHeading" = 'A Practical Plan for Financial Independence',
  "fullDesc" = 'Retirement is not a single date — it is a long, rewarding chapter that deserves steady, predictable cash flow. Estimating what life will cost twenty or thirty years from now can feel abstract, which is why breaking it into clear steps makes such a difference.\n\nWe help you assess your current savings, project realistic living and healthcare expenses taking inflation into account, and structure a sensible mix of growth, debt strategies, Systematic Withdrawal Plans (SWPs), and annuities.',
  "benefits" = '[
    {"icon":"Target","title":"Clear Corpus Estimation","description":"Estimate how much you may need based on your preferred lifestyle, retirement age, and expected inflation."},
    {"icon":"Sprout","title":"Inflation-Aware Planning","description":"Account for rising everyday living and healthcare expenses across a multi-decade retirement."},
    {"icon":"Layers","title":"Dependable Income Structure","description":"Combine liquid reserves, debt strategies, SWPs, and annuities for regular monthly cash flow."},
    {"icon":"RotateCcw","title":"Periodic Plan Reviews","description":"Check progress regularly during your working years and adjust smoothly as retirement approaches."}
  ]'::jsonb,
  "features" = '[
    {"icon":"Armchair","image":"/images/services/retirement-bench.png","title":"Retirement Readiness & Corpus Planning","description":"Assessing existing savings, EPF/PPF/NPS balances, and ongoing contributions against future needs."},
    {"icon":"TrendingUp","image":"/images/services/retirement-planning.png","title":"Systematic Withdrawal Plans (SWPs)","description":"Structuring regular monthly withdrawals from mutual funds while keeping remaining capital invested."},
    {"icon":"ShieldCheck","image":"/images/services/wealth-protection.png","title":"Debt Strategies & Annuities","description":"Using fixed-income options and annuity structures to establish a steady, predictable income base."},
    {"icon":"Compass","image":"/images/services/family-wealth-legacy.png","title":"Healthcare & Contingency Buffers","description":"Setting aside dedicated liquid reserves for medical and family needs without disturbing core income."}
  ]'::jsonb,
  "processHeading" = 'How We Plan Your Retirement',
  "processSubtext" = 'A steady, step-by-step approach from building your corpus to generating reliable retirement income.',
  "processSteps" = '[
    {"step":1,"title":"Lifestyle & Expense Mapping","description":"Clarify your target retirement age, expected monthly expenses, and planned family milestones."},
    {"step":2,"title":"Readiness Assessment","description":"Review current savings and project how inflation and different saving rates affect your corpus."},
    {"step":3,"title":"Income & Asset Structuring","description":"Balance growth assets with debt strategies, SWPs, and annuities suited to your stage of life."},
    {"step":4,"title":"Annual Progress Reviews","description":"Track readiness each year and gradually shift toward stability as retirement draws near."}
  ]'::jsonb,
  "whoWeHelpHeading" = 'Who This Helps',
  "whoWeHelp" = '[
    {"title":"Mid-Career Professionals (35–50)","description":"Earners building retirement savings steadily alongside home loans and children''s education."},
    {"title":"Pre-Retirees (50–60)","description":"Individuals preparing the transition from a monthly salary to a structured retirement income plan."},
    {"title":"Retirees & Senior Couples","description":"Families organising SWPs, fixed income, and liquidity buffers for calm, predictable cash flow."},
    {"title":"Business Owners","description":"Founders building personal retirement independence outside of business equity."}
  ]'::jsonb,
  "faqs" = '[
    {"question":"How does a Systematic Withdrawal Plan (SWP) work in retirement?","answer":"An SWP allows you to withdraw a fixed amount at regular intervals — usually monthly — from a mutual fund investment, while the remaining balance stays invested. It is commonly paired with safer debt reserves for near-term stability."},
    {"question":"When should someone consider annuities alongside debt or mutual funds?","answer":"Annuities can be useful when you want a guaranteed, lifelong income stream for essential household expenses, while keeping other savings liquid and flexible in debt or balanced funds."},
    {"question":"Is my 40s or 50s too late to start serious retirement planning?","answer":"Not at all. Peak earning years often allow higher savings, and having a clear plan at 45 or 55 helps you align asset mix, debt payoffs, and post-retirement income realistically."},
    {"question":"How often should a retirement plan be reviewed?","answer":"Reviewing once a year — or whenever your income, family responsibilities, or retirement timeline changes — keeps your assumptions realistic and your asset mix on track."}
  ]'::jsonb,
  "ctaHeading" = 'Plan Your Retirement With Confidence',
  "ctaDescription" = 'Speak with our advisors to assess your retirement readiness and design a steady, inflation-aware income roadmap.',
  "ctaButtonText" = 'Start Retirement Planning',
  "ctaButtonUrl" = '/consultation?service=retirement-planning',
  "seoTitle" = 'Retirement Planning & Income Advisory India | Vantage Wealth',
  "seoDescription" = 'Estimate your retirement corpus, plan future living expenses, and structure SWP, debt, and annuity income with Vantage Wealth.'
WHERE "id" = 'srv_retirement_planning';

-- 6. Ongoing Portfolio Reviews (PRESERVE)
UPDATE "Service"
SET
  "shortDesc" = 'Understand your consolidated investments, spot overlap or concentration, review costs and liquidity, and stay aligned through regular reviews.',
  "heroHeading" = 'Keep Your Financial Plan Aligned With Your Life.',
  "heroSubtext" = 'Gain a clear, consolidated picture of your existing investments, review asset allocation and costs, and discuss thoughtful adjustments as your life evolves.',
  "heroImage" = '/images/services/wealth-planning.png',
  "heroImageAlt" = 'Wealth advisor reviewing a printed portfolio report with a couple in a sunlit office',
  "thumbnailImage" = '/images/services/wealth-planning.png',
  "ogImage" = '/images/services/wealth-planning.png',
  "contentHeading" = 'Clarity Over Scattered Investments',
  "fullDesc" = 'Over the years, many families accumulate mutual funds, deposits, and policies across different platforms and advisors. Without regular check-ins, it is easy for portfolios to develop hidden overlap, drift away from your intended risk level, or carry unnecessary costs.\n\nOur ongoing portfolio reviews bring everything into one clear view, helping you understand what you own, assess liquidity and concentration, and decide calmly whether any rebalancing is needed.',
  "benefits" = '[
    {"icon":"ClipboardList","title":"Consolidated Assessment","description":"See all your existing mutual funds and holdings together instead of piecing together separate apps."},
    {"icon":"BarChart3","title":"Overlap & Concentration Check","description":"Identify duplicate funds or over-exposure to a single sector, asset class, or issuer."},
    {"icon":"TrendingUp","title":"Cost & Liquidity Awareness","description":"Review expense ratios, exit loads, and how easily funds can be accessed when needed."},
    {"icon":"RotateCcw","title":"Calm Rebalancing Discussions","description":"Decide thoughtfully when to trim, hold, or redirect money rather than reacting to market swings."}
  ]'::jsonb,
  "features" = '[
    {"icon":"ClipboardList","image":"/images/services/wealth-planning.png","title":"Consolidated Portfolio Review","description":"Half-yearly check-ins covering asset mix, goal progress, and overall risk balance."},
    {"icon":"BarChart3","image":"/images/services/investment-advisory.png","title":"Allocation & Overlap Diagnostics","description":"Checking equity-debt balance, scheme duplication, and portfolio concentration."},
    {"icon":"TrendingUp","image":"/images/services/tax-planning.png","title":"Cost, Tax & Liquidity Check","description":"Reviewing fund costs, holding periods, and capital gains implications before making changes."},
    {"icon":"Compass","image":"/images/services/retirement-planning.png","title":"Event-Driven Reviews","description":"Dedicated strategy discussions around job changes, bonuses, property sales, or family milestones."}
  ]'::jsonb,
  "processHeading" = 'How Ongoing Reviews Work',
  "processSubtext" = 'A structured check-in every six months, plus timely reviews whenever life changes.',
  "processSteps" = '[
    {"step":1,"title":"Holdings Consolidation","description":"Gather current statements across your accounts into one clear portfolio summary."},
    {"step":2,"title":"Allocation & Cost Check","description":"Review asset allocation drift, scheme overlap, liquidity, and ongoing costs."},
    {"step":3,"title":"Advisor Discussion","description":"Walk through what is working well, what has shifted, and whether adjustments are warranted."},
    {"step":4,"title":"Measured Execution","description":"Implement agreed rebalancing steps calmly with tax and exit-load considerations in mind."}
  ]'::jsonb,
  "whoWeHelpHeading" = 'Who This Helps',
  "whoWeHelp" = '[
    {"title":"Investors With Scattered Accounts","description":"Families holding funds across multiple apps, banks, or past advisors without one unified view."},
    {"title":"Long-Term Advisory Clients","description":"Individuals who prefer calm, scheduled half-yearly reviews over reactive trading."},
    {"title":"Investors Seeking a Second Opinion","description":"People wanting an honest check on portfolio overlap, risk levels, and ongoing costs."},
    {"title":"Families Approaching Milestones","description":"Households preparing for education expenses, property purchases, or retirement within 3–5 years."}
  ]'::jsonb,
  "faqs" = '[
    {"question":"How often should a portfolio be reviewed?","answer":"For most families, a structured review every six months — alongside a check-in after major life or income events — keeps the portfolio aligned without encouraging unnecessary tinkering."},
    {"question":"Do I have to move all my investments to Vantage Wealth before a review?","answer":"No. We can start by reviewing your existing holdings across platforms so you get a clear picture of overlap, asset mix, costs, and alignment first."},
    {"question":"What does a portfolio overlap check show?","answer":"Many investors hold 15 or more mutual funds that own many of the same underlying stocks. Identifying overlap helps simplify your portfolio and manage risk more cleanly."},
    {"question":"Does every portfolio review mean buying or selling funds?","answer":"Not at all. If your asset allocation, liquidity, and holdings are already aligned with your goals, the right decision is often to stay the course."}
  ]'::jsonb,
  "ctaHeading" = 'Bring Your Investments Into One Clear View',
  "ctaDescription" = 'Schedule a structured portfolio review to assess asset allocation, overlap, costs, and alignment with your goals.',
  "ctaButtonText" = 'Schedule a Portfolio Review',
  "ctaButtonUrl" = '/consultation?service=ongoing-portfolio-reviews',
  "seoTitle" = 'Ongoing Portfolio Reviews & Rebalancing Advisory | Vantage Wealth',
  "seoDescription" = 'Consolidated portfolio assessment, asset allocation review, overlap checks, and disciplined rebalancing discussions with Vantage Wealth.'
WHERE "id" = 'srv_ongoing_portfolio_reviews';

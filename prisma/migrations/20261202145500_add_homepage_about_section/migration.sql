-- AlterTable
ALTER TABLE "BusinessSettings" ADD COLUMN     "aboutEyebrow" TEXT NOT NULL DEFAULT 'ABOUT VANTAGE WEALTH',
ADD COLUMN     "aboutHeading" TEXT NOT NULL DEFAULT 'A More Thoughtful Approach to Managing Your Wealth.',
ADD COLUMN     "aboutNarrative" TEXT NOT NULL DEFAULT 'At Vantage Wealth, we believe financial decisions should never be viewed in isolation. Investments, protection, taxation, borrowing and retirement planning are all connected, and each plays an important role in shaping your financial future.

We work with individuals and families to bring these decisions together through a considered, personalised approach. Our aim is to understand what matters to you, help you make informed choices and build a financial strategy that evolves with your life.',
ADD COLUMN     "aboutClosingStatement" TEXT NOT NULL DEFAULT 'Because wealth is not just about what you accumulate. It is also about what you protect, the choices you make and the future you create.',
ADD COLUMN     "aboutCtaText" TEXT NOT NULL DEFAULT 'DISCOVER VANTAGE WEALTH',
ADD COLUMN     "aboutCtaUrl" TEXT NOT NULL DEFAULT '/about',
ADD COLUMN     "aboutImageUrl" TEXT NOT NULL DEFAULT '/images/about/vantage-headquarters.png',
ADD COLUMN     "aboutImageAlt" TEXT NOT NULL DEFAULT 'Vantage Wealth Advisory Office',
ADD COLUMN     "aboutImagePosition" TEXT NOT NULL DEFAULT 'object-center',
ADD COLUMN     "aboutPublished" BOOLEAN NOT NULL DEFAULT true;

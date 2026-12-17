export type HeroTextAlignment = "left" | "center" | "right";
export type HeroTextPosition = "top" | "center" | "bottom";
export type HeroOverlayIntensity = "light" | "medium" | "dark";
export type HeroCtaStyle = "primary" | "secondary";

export interface HeroSlideItem {
  id: string;
  eyebrow?: string | null;
  headline: string;
  description: string;
  desktopImage: string;
  mobileImage?: string | null;
  imageAlt?: string | null;
  primaryCtaEnabled: boolean;
  primaryCtaLabel?: string | null;
  primaryCtaUrl?: string | null;
  primaryCtaStyle: HeroCtaStyle | string;
  primaryCtaNewTab: boolean;
  secondaryCtaEnabled: boolean;
  secondaryCtaLabel?: string | null;
  secondaryCtaUrl?: string | null;
  secondaryCtaStyle: HeroCtaStyle | string;
  secondaryCtaNewTab: boolean;
  textAlignment: HeroTextAlignment | string;
  textPosition: HeroTextPosition | string;
  overlayIntensity: HeroOverlayIntensity | string;
  displayOrder: number;
  isPublished: boolean;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface HeroSlideFormData {
  eyebrow: string;
  headline: string;
  description: string;
  desktopImage: string;
  mobileImage: string;
  imageAlt: string;
  primaryCtaEnabled: boolean;
  primaryCtaLabel: string;
  primaryCtaUrl: string;
  primaryCtaStyle: HeroCtaStyle;
  primaryCtaNewTab: boolean;
  secondaryCtaEnabled: boolean;
  secondaryCtaLabel: string;
  secondaryCtaUrl: string;
  secondaryCtaStyle: HeroCtaStyle;
  secondaryCtaNewTab: boolean;
  textAlignment: HeroTextAlignment;
  textPosition: HeroTextPosition;
  overlayIntensity: HeroOverlayIntensity;
  displayOrder: number;
  isPublished: boolean;
}

export interface HeroSliderSettings {
  heroSliderEnabled: boolean;
  heroSliderAutoplay: boolean;
  heroSliderDurationMs: number;
}

"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Save,
  Building2,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  AlertCircle,
  ShieldCheck,
  ImageIcon,
  Upload,
  X,
  Compass,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { BusinessSettingsData } from "@/types/service";
import { isValidWhatsAppUrl } from "@/lib/whatsapp";

const POSITION_OPTIONS = [
  { value: "object-center", label: "Center (Balanced)" },
  { value: "object-top", label: "Top (Focus on Faces)" },
  { value: "object-bottom", label: "Bottom" },
  { value: "object-left", label: "Left" },
  { value: "object-right", label: "Right (Subject on Right)" },
];

export default function AdminSettingsPage() {
  const [formData, setFormData] = useState<BusinessSettingsData>({
    companyName: "",
    tagline: "",
    phone: "",
    email: "",
    address: "",
    consultationUrl: "",
    copyrightNotice: "",
    heroHeading: "A Clearer Perspective on Your Wealth.",
    heroSubheading: "Integrated financial solutions to help you grow, protect and preserve your wealth.",
    heroNarrative: "",
    heroImageUrl: "/images/home/hero-advisory.png",
    heroImageAlt: "Vantage Wealth Senior Advisory Counsel",
    heroImagePosition: "object-center",
    heroCtaText: "Book a Consultation",
    heroCtaUrl: "/consultation",
    aboutEyebrow: "ABOUT VANTAGE WEALTH",
    aboutHeading: "A More Thoughtful Approach to Managing Your Wealth.",
    aboutNarrative:
      "At Vantage Wealth, we believe financial decisions should never be viewed in isolation. Investments, protection, taxation, borrowing and retirement planning are all connected, and each plays an important role in shaping your financial future.\n\nWe work with individuals and families to bring these decisions together through a considered, personalised approach. Our aim is to understand what matters to you, help you make informed choices and build a financial strategy that evolves with your life.",
    aboutClosingStatement:
      "Because wealth is not just about what you accumulate. It is also about what you protect, the choices you make and the future you create.",
    aboutCtaText: "DISCOVER VANTAGE WEALTH",
    aboutCtaUrl: "/about",
    aboutImageUrl: "/images/about/vantage-headquarters.png",
    aboutImageAlt: "Vantage Wealth Advisory Office",
    aboutImagePosition: "object-center",
    aboutPublished: true,
    aboutPillars: [
      { title: "Who We Are", description: "" },
      { title: "Who We Serve", description: "" },
      { title: "Why Choose Vantage Wealth", description: "" },
      { title: "Our Approach", description: "" },
    ],
    leadershipEyebrow: "OUR LEADERSHIP TEAM",
    leadershipHeading: "Experienced Professionals Guiding Your Wealth.",
    leadershipSubheading: "",
    philosophyEyebrow: "OUR PHILOSOPHY",
    philosophyHeading: "Protect. Perform. Preserve.",
    philosophySubheading: "",
    philosophyPillars: [],
    howWeWorkEyebrow: "HOW WE WORK",
    howWeWorkHeading: "A Considered Process Around Your Goals.",
    howWeWorkSubheading: "",
    howWeWorkSteps: [],
    aboutPageData: {
      section1Heading: "About Vantage Wealth",
      section1Subheading: "Integrated Financial Solutions. Thoughtful Wealth Decisions.",
      section1Body: "",
      section2Heading: "Who We Serve",
      section2Subheading:
        "Financial Solutions for Every Stage of Your Professional Journey",
      section2Body: "",
      section3Heading: "Why Vantage Wealth",
      section3Subheading:
        "Professional Expertise. Personal Understanding. Lasting Relationships.",
      section3Body: "",
      section4Heading: "Our Approach & Commitment",
      section4Subheading:
        "Understanding Your Needs. Connecting the Right Solutions.",
      section4Body: "",
      section5Heading: "Our Leadership Team",
      section5Subheading:
        "Experienced Professionals. Shared Values. One Commitment.",
      section5Intro: "",
      mentorsHeading: "Our Mentors",
      mentorsSubheading: "Experienced Perspectives Guiding Our Practice.",
    },
    whatsappEnabled: false,
    whatsappUrl: "",
    whatsappMessage: "",
    whatsappTooltip: "Chat with us on WhatsApp",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  // Media Library Modal state
  const [showMediaModal, setShowMediaModal] = useState(false);
  const [mediaTarget, setMediaTarget] = useState<"hero" | "about">("hero");
  const [mediaItems, setMediaItems] = useState<any[]>([]);
  const [loadingMedia, setLoadingMedia] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const aboutFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function loadSettings() {
      try {
        setLoading(true);
        const res = await fetch("/api/admin/settings");
        if (!res.ok) throw new Error("Failed to load settings from PostgreSQL");
        const data = await res.json();
        if (data.settings) {
          setFormData({
            companyName: data.settings.companyName || "",
            tagline: data.settings.tagline || "",
            phone: data.settings.phone || "",
            email: data.settings.email || "",
            address: data.settings.address || "",
            consultationUrl: data.settings.consultationUrl || "",
            copyrightNotice: data.settings.copyrightNotice || "",
            heroHeading: data.settings.heroHeading || "A Clearer Perspective on Your Wealth.",
            heroSubheading:
              data.settings.heroSubheading ||
              "Integrated financial solutions to help you grow, protect and preserve your wealth.",
            heroNarrative: data.settings.heroNarrative ?? "",
            heroImageUrl: data.settings.heroImageUrl || "/images/home/hero-advisory.png",
            heroImageAlt: data.settings.heroImageAlt || "Vantage Wealth Senior Advisory Counsel",
            heroImagePosition: data.settings.heroImagePosition || "object-center",
            heroCtaText: data.settings.heroCtaText || "Book a Consultation",
            heroCtaUrl: data.settings.heroCtaUrl || "/consultation",
            aboutEyebrow: data.settings.aboutEyebrow || "ABOUT VANTAGE WEALTH",
            aboutHeading:
              data.settings.aboutHeading || "A More Thoughtful Approach to Managing Your Wealth.",
            aboutNarrative: data.settings.aboutNarrative ?? "",
            aboutClosingStatement: data.settings.aboutClosingStatement ?? "",
            aboutCtaText: data.settings.aboutCtaText || "DISCOVER VANTAGE WEALTH",
            aboutCtaUrl: data.settings.aboutCtaUrl || "/about",
            aboutImageUrl: data.settings.aboutImageUrl || "/images/about/vantage-headquarters.png",
            aboutImageAlt: data.settings.aboutImageAlt || "Vantage Wealth Advisory Office",
            aboutImagePosition: data.settings.aboutImagePosition || "object-center",
            aboutPublished: data.settings.aboutPublished ?? true,
            aboutPillars: Array.isArray(data.settings.aboutPillars)
              ? data.settings.aboutPillars
              : [],
            leadershipEyebrow: data.settings.leadershipEyebrow || "OUR LEADERSHIP TEAM",
            leadershipHeading:
              data.settings.leadershipHeading ||
              "Experienced Professionals Guiding Your Wealth.",
            leadershipSubheading: data.settings.leadershipSubheading || "",
            philosophyEyebrow: data.settings.philosophyEyebrow || "OUR PHILOSOPHY",
            philosophyHeading:
              data.settings.philosophyHeading || "Protect. Perform. Preserve.",
            philosophySubheading: data.settings.philosophySubheading || "",
            philosophyPillars: Array.isArray(data.settings.philosophyPillars)
              ? data.settings.philosophyPillars
              : [],
            howWeWorkEyebrow: data.settings.howWeWorkEyebrow || "HOW WE WORK",
            howWeWorkHeading:
              data.settings.howWeWorkHeading ||
              "A Considered Process Around Your Goals.",
            howWeWorkSubheading: data.settings.howWeWorkSubheading || "",
            howWeWorkSteps: Array.isArray(data.settings.howWeWorkSteps)
              ? data.settings.howWeWorkSteps
              : [],
            aboutPageData: data.settings.aboutPageData || undefined,
            whatsappEnabled: data.settings.whatsappEnabled ?? false,
            whatsappUrl: data.settings.whatsappUrl || "",
            whatsappMessage: data.settings.whatsappMessage || "",
            whatsappTooltip:
              data.settings.whatsappTooltip ?? "Chat with us on WhatsApp",
          });
        }
      } catch (e: any) {
        setStatusMessage({ type: "error", text: e.message || "Failed to load settings" });
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const openMediaLibrary = async (target: "hero" | "about" = "hero") => {
    setMediaTarget(target);
    setShowMediaModal(true);
    setLoadingMedia(true);
    try {
      const res = await fetch("/api/admin/media");
      if (res.ok) {
        const data = await res.json();
        setMediaItems(data.media || []);
      }
    } catch (err) {
      console.warn("Failed to load media assets:", err);
    } finally {
      setLoadingMedia(false);
    }
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: "hero" | "about" = mediaTarget
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("File size exceeds 5MB limit.");
      return;
    }

    setUploadingImage(true);
    try {
      const uploadFormData = new FormData();
      uploadFormData.append("file", file);
      uploadFormData.append(
        "altText",
        target === "about"
          ? formData.aboutImageAlt || "Vantage Wealth Advisory Office"
          : formData.heroImageAlt || "Homepage Hero Photograph"
      );

      const res = await fetch("/api/admin/media", {
        method: "POST",
        body: uploadFormData,
      });

      if (!res.ok) throw new Error("Failed to upload image");
      const data = await res.json();

      if (data.media?.url) {
        setIsDirty(true);
        if (target === "about") {
          setFormData((prev) => ({
            ...prev,
            aboutImageUrl: data.media.url,
            aboutImageAlt: data.media.altText || prev.aboutImageAlt,
          }));
        } else {
          setFormData((prev) => ({
            ...prev,
            heroImageUrl: data.media.url,
            heroImageAlt: data.media.altText || prev.heroImageAlt,
          }));
        }
        setShowMediaModal(false);
      }
    } catch (err: any) {
      alert(err.message || "Image upload failed");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    const trimmedWaUrl = (formData.whatsappUrl || "").trim();
    if (trimmedWaUrl && !isValidWhatsAppUrl(trimmedWaUrl)) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid WhatsApp click-to-chat URL (for example, https://wa.me/919XXXXXXXXX).",
      });
      return;
    }

    if (formData.whatsappEnabled && !isValidWhatsAppUrl(trimmedWaUrl)) {
      setStatusMessage({
        type: "error",
        text: "Provide a valid WhatsApp destination URL before enabling the floating WhatsApp widget.",
      });
      return;
    }

    setSaving(true);

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update settings in PostgreSQL");

      setStatusMessage({
        type: "success",
        text: "Business settings and Homepage Hero configuration saved authoritatively to PostgreSQL.",
      });
      setIsDirty(false);
      setTimeout(() => setStatusMessage(null), 4000);
    } catch (e: any) {
      setStatusMessage({ type: "error", text: e.message || "Failed to save settings" });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-xs text-[#172B46]/60 bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm">
        Loading business settings from PostgreSQL...
      </div>
    );
  }

  return (
    <div className="space-y-6 w-full max-w-4xl pb-12 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5DFD5] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase font-semibold tracking-wider text-[#B08D57]">
              Configuration &amp; Brand
            </span>
          </div>
          <h1 className="text-[24px] sm:text-[28px] lg:text-[30px] font-semibold text-[#172B46] tracking-tight leading-tight mt-0.5">
            Business Settings &amp; Homepage CMS
          </h1>
          <p className="text-[13px] text-[#172B46]/70 mt-1">
            Global corporate identity, contact parameters, Homepage Hero, and About Vantage Wealth content stored in PostgreSQL.
          </p>
        </div>

        <button
          type="submit"
          form="settingsForm"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] px-5 py-2.5 rounded-sm text-[13px] font-semibold tracking-wide transition-colors shadow-2xs cursor-pointer disabled:opacity-50"
        >
          <Save className="w-4 h-4 text-[#C9A975]" />
          <span>{saving ? "Saving to Database..." : "Save Settings"}</span>
        </button>
      </div>

      {/* Status Messages */}
      {statusMessage && (
        <div
          className={`p-3.5 rounded-sm text-xs font-medium flex items-center gap-2.5 border ${
            statusMessage.type === "success"
              ? "bg-green-50 border-green-200 text-green-800"
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          {statusMessage.type === "success" ? (
            <CheckCircle className="w-4 h-4 shrink-0 text-green-600" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Settings Form */}
      <form id="settingsForm" onSubmit={handleSave} className="space-y-6">
        {/* 1. HOMEPAGE HERO CMS SECTION */}
        <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-sm border border-[#E5DFD5] shadow-2xs space-y-6">
          <div className="border-b border-[#E5DFD5] pb-3 flex items-center justify-between">
            <h2 className="text-sm font-sans font-bold text-[#172B46] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#B08D57]" />
              <span>Homepage Hero Section (CMS)</span>
            </h2>
            <span className="text-[11px] font-semibold text-[#B08D57] uppercase tracking-wider">
              PostgreSQL Managed
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                Hero Main Heading *
              </label>
              <input
                type="text"
                required
                value={formData.heroHeading}
                onChange={(e) => setFormData({ ...formData, heroHeading: e.target.value })}
                placeholder="A Clearer Perspective on Your Wealth."
                className="w-full px-3.5 py-2.5 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs font-medium text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                Hero Subheading / Tagline
              </label>
              <input
                type="text"
                value={formData.heroSubheading}
                onChange={(e) => setFormData({ ...formData, heroSubheading: e.target.value })}
                placeholder="Integrated financial solutions to help you grow, protect and preserve your wealth."
                className="w-full px-3.5 py-2.5 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                Hero Narrative Paragraphs (Separate multiple paragraphs with blank lines)
              </label>
              <textarea
                rows={4}
                value={formData.heroNarrative}
                onChange={(e) => setFormData({ ...formData, heroNarrative: e.target.value })}
                placeholder="At Vantage Wealth, we bring together..."
                className="w-full px-3.5 py-2.5 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm font-sans"
              />
            </div>

            {/* Hero Image Controls & Live Preview */}
            <div className="border-t border-[#E5DFD5] pt-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#172B46]">
                  Hero Photograph &amp; Focal Point
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openMediaLibrary("hero")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF8F5] border border-[#B08D57]/60 hover:bg-[#B08D57] hover:text-[#FFFFFF] text-[11px] font-semibold text-[#172B46] rounded-xs transition-colors cursor-pointer"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-[#B08D57] group-hover:text-[#FFFFFF]" />
                    <span>Choose from Media Library</span>
                  </button>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#172B46] hover:bg-[#B08D57] text-[11px] font-semibold text-[#FFFFFF] rounded-xs transition-colors cursor-pointer">
                    <Upload className="w-3.5 h-3.5 text-[#C9A975]" />
                    <span>{uploadingImage ? "Uploading..." : "Upload New Photo"}</span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, "hero")}
                      className="hidden"
                      disabled={uploadingImage}
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                {/* Image URL & Alt & Position inputs */}
                <div className="sm:col-span-7 space-y-3.5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70 mb-1">
                      Image Path or URL *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.heroImageUrl}
                      onChange={(e) => setFormData({ ...formData, heroImageUrl: e.target.value })}
                      placeholder="/images/home/hero-advisory.png"
                      className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs font-mono text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70 mb-1">
                        Focal Point Position
                      </label>
                      <select
                        value={formData.heroImagePosition}
                        onChange={(e) => setFormData({ ...formData, heroImagePosition: e.target.value })}
                        className="w-full px-3 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                      >
                        {POSITION_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70 mb-1">
                        Image Alt Description
                      </label>
                      <input
                        type="text"
                        value={formData.heroImageAlt}
                        onChange={(e) => setFormData({ ...formData, heroImageAlt: e.target.value })}
                        placeholder="Vantage Wealth Senior Advisory Counsel"
                        className="w-full px-3 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                      />
                    </div>
                  </div>

                  {/* Preset quick button */}
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-[11px] text-[#172B46]/60">Quick Presets:</span>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          heroImageUrl: "/images/home/hero-advisory.png",
                          heroImagePosition: "object-center",
                        }))
                      }
                      className="text-[11px] px-2 py-0.5 bg-[#F7F5F0] border border-[#E5DFD5] hover:border-[#B08D57] rounded-xs cursor-pointer text-[#172B46]"
                    >
                      Default Advisory Counsel
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          heroImageUrl: "/images/about/vantage-headquarters.png",
                          heroImagePosition: "object-center",
                        }))
                      }
                      className="text-[11px] px-2 py-0.5 bg-[#F7F5F0] border border-[#E5DFD5] hover:border-[#B08D57] rounded-xs cursor-pointer text-[#172B46]"
                    >
                      Office Headquarters
                    </button>
                  </div>
                </div>

                {/* Live Focal Point Preview Box */}
                <div className="sm:col-span-5 space-y-1.5">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70">
                    Live Hero Image Preview ({formData.heroImagePosition})
                  </span>
                  <div className="relative w-full h-44 rounded-sm overflow-hidden border-2 border-[#E5DFD5] bg-[#F7F5F0] shadow-inner">
                    {formData.heroImageUrl ? (
                      <Image
                        src={formData.heroImageUrl}
                        alt={formData.heroImageAlt || "Preview"}
                        fill
                        sizes="320px"
                        className={`object-cover ${formData.heroImagePosition || "object-center"}`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-[#172B46]/40">
                        No image specified
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#F7F5F0]/60 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            {/* Primary Call to Action Configuration */}
            <div className="border-t border-[#E5DFD5] pt-5">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-3">
                Hero Primary Call-To-Action (CTA) Button
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70 mb-1">
                    Button Label
                  </label>
                  <input
                    type="text"
                    value={formData.heroCtaText}
                    onChange={(e) => setFormData({ ...formData, heroCtaText: e.target.value })}
                    placeholder="Book a Consultation"
                    className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70 mb-1">
                    Button Target URL
                  </label>
                  <input
                    type="text"
                    value={formData.heroCtaUrl}
                    onChange={(e) => setFormData({ ...formData, heroCtaUrl: e.target.value })}
                    placeholder="/consultation"
                    className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs font-mono text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 1B. HOMEPAGE ABOUT VANTAGE WEALTH CMS SECTION */}
        <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-sm border border-[#E5DFD5] shadow-2xs space-y-6">
          <div className="border-b border-[#E5DFD5] pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-sm font-sans font-bold text-[#172B46] flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#B08D57]" />
              <span>Homepage About Vantage Wealth Section (CMS)</span>
            </h2>
            <div className="flex items-center gap-3">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#172B46] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={formData.aboutPublished ?? true}
                  onChange={(e) => {
                    setIsDirty(true);
                    setFormData({ ...formData, aboutPublished: e.target.checked });
                  }}
                  className="w-4 h-4 accent-[#172B46] rounded-xs cursor-pointer"
                />
                <span>
                  {formData.aboutPublished ?? true ? (
                    <span className="text-emerald-700">Published (Visible on Homepage)</span>
                  ) : (
                    <span className="text-amber-700">Draft (Hidden from Homepage)</span>
                  )}
                </span>
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-4">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                  Eyebrow Label
                </label>
                <input
                  type="text"
                  value={formData.aboutEyebrow || ""}
                  onChange={(e) => {
                    setIsDirty(true);
                    setFormData({ ...formData, aboutEyebrow: e.target.value });
                  }}
                  placeholder="ABOUT VANTAGE WEALTH"
                  className="w-full px-3.5 py-2.5 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs font-semibold text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>

              <div className="sm:col-span-8">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                  Section Heading *
                </label>
                <input
                  type="text"
                  required
                  value={formData.aboutHeading || ""}
                  onChange={(e) => {
                    setIsDirty(true);
                    setFormData({ ...formData, aboutHeading: e.target.value });
                  }}
                  placeholder="A More Thoughtful Approach to Managing Your Wealth."
                  className="w-full px-3.5 py-2.5 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs font-medium text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                Main Narrative Paragraphs (Separate multiple paragraphs with blank lines)
              </label>
              <textarea
                rows={5}
                value={formData.aboutNarrative || ""}
                onChange={(e) => {
                  setIsDirty(true);
                  setFormData({ ...formData, aboutNarrative: e.target.value });
                }}
                placeholder="At Vantage Wealth, we believe financial decisions should never be viewed in isolation..."
                className="w-full px-3.5 py-2.5 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm font-sans"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                Closing Statement
              </label>
              <textarea
                rows={2}
                value={formData.aboutClosingStatement || ""}
                onChange={(e) => {
                  setIsDirty(true);
                  setFormData({ ...formData, aboutClosingStatement: e.target.value });
                }}
                placeholder="Because wealth is not just about what you accumulate..."
                className="w-full px-3.5 py-2.5 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm font-sans"
              />
            </div>

            {/* About Section Image Controls & Live Preview */}
            <div className="border-t border-[#E5DFD5] pt-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#172B46]">
                  Section Photograph &amp; Focal Point
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openMediaLibrary("about")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF8F5] border border-[#B08D57]/60 hover:bg-[#B08D57] hover:text-[#FFFFFF] text-[11px] font-semibold text-[#172B46] rounded-xs transition-colors cursor-pointer"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-[#B08D57]" />
                    <span>Choose from Media Library</span>
                  </button>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#172B46] hover:bg-[#B08D57] text-[11px] font-semibold text-[#FFFFFF] rounded-xs transition-colors cursor-pointer">
                    <Upload className="w-3.5 h-3.5 text-[#C9A975]" />
                    <span>{uploadingImage ? "Uploading..." : "Upload New Photo"}</span>
                    <input
                      ref={aboutFileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, "about")}
                      className="hidden"
                      disabled={uploadingImage}
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                <div className="sm:col-span-7 space-y-3.5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70 mb-1">
                      Image Path or URL *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.aboutImageUrl || ""}
                      onChange={(e) => {
                        setIsDirty(true);
                        setFormData({ ...formData, aboutImageUrl: e.target.value });
                      }}
                      placeholder="/images/about/vantage-headquarters.png"
                      className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs font-mono text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70 mb-1">
                        Focal Point Position
                      </label>
                      <select
                        value={formData.aboutImagePosition || "object-center"}
                        onChange={(e) => {
                          setIsDirty(true);
                          setFormData({ ...formData, aboutImagePosition: e.target.value });
                        }}
                        className="w-full px-3 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                      >
                        {POSITION_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70 mb-1">
                        Image Alt Description
                      </label>
                      <input
                        type="text"
                        value={formData.aboutImageAlt || ""}
                        onChange={(e) => {
                          setIsDirty(true);
                          setFormData({ ...formData, aboutImageAlt: e.target.value });
                        }}
                        placeholder="Vantage Wealth Advisory Office"
                        className="w-full px-3 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Live About Image Preview */}
                <div className="sm:col-span-5 space-y-1.5">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70">
                    Live About Image Preview ({formData.aboutImagePosition || "object-center"})
                  </span>
                  <div className="relative w-full h-44 rounded-sm overflow-hidden border-2 border-[#E5DFD5] bg-[#F7F5F0] shadow-inner">
                    {formData.aboutImageUrl ? (
                      <Image
                        src={formData.aboutImageUrl}
                        alt={formData.aboutImageAlt || "About Preview"}
                        fill
                        sizes="320px"
                        className={`object-cover ${formData.aboutImagePosition || "object-center"}`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-[#172B46]/40">
                        No image specified
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* About CTA Button Configuration */}
            <div className="border-t border-[#E5DFD5] pt-5">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-3">
                About Section Call-To-Action (CTA) Button
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70 mb-1">
                    Button Label
                  </label>
                  <input
                    type="text"
                    value={formData.aboutCtaText || ""}
                    onChange={(e) => {
                      setIsDirty(true);
                      setFormData({ ...formData, aboutCtaText: e.target.value });
                    }}
                    placeholder="DISCOVER VANTAGE WEALTH"
                    className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70 mb-1">
                    Button Target URL
                  </label>
                  <input
                    type="text"
                    value={formData.aboutCtaUrl || ""}
                    onChange={(e) => {
                      setIsDirty(true);
                      setFormData({ ...formData, aboutCtaUrl: e.target.value });
                    }}
                    placeholder="/about"
                    className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs font-mono text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                  />
                </div>
              </div>
            </div>
            {/* About 4 Core Pillars (Who We Are / Who We Serve / Why Choose / Our Approach) */}
            {(formData.aboutPillars || []).length > 0 && (
              <div className="border-t border-[#E5DFD5] pt-5 space-y-3">
                <span className="block text-xs font-bold uppercase tracking-wider text-[#172B46]">
                  About Highlights (Who We Are, Who We Serve, Why Choose, Our Approach)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(formData.aboutPillars || []).map((pillar, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-[#FAF8F5] border border-[#E5DFD5] rounded-sm space-y-2"
                    >
                      <input
                        type="text"
                        value={pillar.title}
                        onChange={(e) => {
                          setIsDirty(true);
                          const next = [...(formData.aboutPillars || [])];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setFormData({ ...formData, aboutPillars: next });
                        }}
                        className="w-full px-3 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs font-semibold text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
                      />
                      <textarea
                        rows={2}
                        value={pillar.description}
                        onChange={(e) => {
                          setIsDirty(true);
                          const next = [...(formData.aboutPillars || [])];
                          next[idx] = { ...next[idx], description: e.target.value };
                          setFormData({ ...formData, aboutPillars: next });
                        }}
                        className="w-full px-3 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 1.6 HOMEPAGE LEADERSHIP, PHILOSOPHY & HOW WE WORK CMS */}
        <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-sm border border-[#E5DFD5] shadow-2xs space-y-6">
          <h2 className="text-sm font-sans font-bold text-[#172B46] border-b border-[#E5DFD5] pb-2 flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#B08D57]" />
            <span>Homepage Leadership, 3P Philosophy &amp; How We Work</span>
          </h2>

          {/* Leadership Section Header */}
          <div className="space-y-3">
            <span className="block text-xs font-bold uppercase tracking-wider text-[#172B46]">
              Section 3: Leadership Team Header (Profiles managed under Admin &rarr; Team)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70 mb-1">
                  Eyebrow
                </label>
                <input
                  type="text"
                  value={formData.leadershipEyebrow || ""}
                  onChange={(e) => {
                    setIsDirty(true);
                    setFormData({ ...formData, leadershipEyebrow: e.target.value });
                  }}
                  className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70 mb-1">
                  Heading
                </label>
                <input
                  type="text"
                  value={formData.leadershipHeading || ""}
                  onChange={(e) => {
                    setIsDirty(true);
                    setFormData({ ...formData, leadershipHeading: e.target.value });
                  }}
                  className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#172B46]/70 mb-1">
                Subheading
              </label>
              <input
                type="text"
                value={formData.leadershipSubheading || ""}
                onChange={(e) => {
                  setIsDirty(true);
                  setFormData({ ...formData, leadershipSubheading: e.target.value });
                }}
                className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
              />
            </div>
          </div>

          {/* Philosophy Section */}
          <div className="border-t border-[#E5DFD5] pt-5 space-y-3">
            <span className="block text-xs font-bold uppercase tracking-wider text-[#172B46]">
              Section 4: Our Philosophy (3P Pillars)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                value={formData.philosophyEyebrow || ""}
                onChange={(e) => {
                  setIsDirty(true);
                  setFormData({ ...formData, philosophyEyebrow: e.target.value });
                }}
                placeholder="OUR PHILOSOPHY"
                className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
              />
              <input
                type="text"
                value={formData.philosophyHeading || ""}
                onChange={(e) => {
                  setIsDirty(true);
                  setFormData({ ...formData, philosophyHeading: e.target.value });
                }}
                placeholder="Protect. Perform. Preserve."
                className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
              />
            </div>
            <input
              type="text"
              value={formData.philosophySubheading || ""}
              onChange={(e) => {
                setIsDirty(true);
                setFormData({ ...formData, philosophySubheading: e.target.value });
              }}
              className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(formData.philosophyPillars || []).map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-[#FAF8F5] border border-[#E5DFD5] rounded-sm space-y-2"
                >
                  <input
                    type="text"
                    value={pillar.title}
                    onChange={(e) => {
                      setIsDirty(true);
                      const next = [...(formData.philosophyPillars || [])];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setFormData({ ...formData, philosophyPillars: next });
                    }}
                    className="w-full px-2.5 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs font-bold text-[#172B46] rounded-sm"
                  />
                  <input
                    type="text"
                    value={pillar.subtitle}
                    onChange={(e) => {
                      setIsDirty(true);
                      const next = [...(formData.philosophyPillars || [])];
                      next[idx] = { ...next[idx], subtitle: e.target.value };
                      setFormData({ ...formData, philosophyPillars: next });
                    }}
                    className="w-full px-2.5 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs font-medium text-[#B08D57] rounded-sm"
                  />
                  <textarea
                    rows={3}
                    value={pillar.description}
                    onChange={(e) => {
                      setIsDirty(true);
                      const next = [...(formData.philosophyPillars || [])];
                      next[idx] = { ...next[idx], description: e.target.value };
                      setFormData({ ...formData, philosophyPillars: next });
                    }}
                    className="w-full px-2.5 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* How We Work Section */}
          <div className="border-t border-[#E5DFD5] pt-5 space-y-3">
            <span className="block text-xs font-bold uppercase tracking-wider text-[#172B46]">
              Section 6: How We Work (4-Stage Client Journey)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                value={formData.howWeWorkEyebrow || ""}
                onChange={(e) => {
                  setIsDirty(true);
                  setFormData({ ...formData, howWeWorkEyebrow: e.target.value });
                }}
                placeholder="HOW WE WORK"
                className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
              />
              <input
                type="text"
                value={formData.howWeWorkHeading || ""}
                onChange={(e) => {
                  setIsDirty(true);
                  setFormData({ ...formData, howWeWorkHeading: e.target.value });
                }}
                placeholder="A Considered Process Around Your Goals."
                className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
              />
            </div>
            <input
              type="text"
              value={formData.howWeWorkSubheading || ""}
              onChange={(e) => {
                setIsDirty(true);
                setFormData({ ...formData, howWeWorkSubheading: e.target.value });
              }}
              className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {(formData.howWeWorkSteps || []).map((st, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-[#FAF8F5] border border-[#E5DFD5] rounded-sm space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={st.step}
                      onChange={(e) => {
                        setIsDirty(true);
                        const next = [...(formData.howWeWorkSteps || [])];
                        next[idx] = { ...next[idx], step: e.target.value };
                        setFormData({ ...formData, howWeWorkSteps: next });
                      }}
                      className="w-12 px-2 py-1 bg-[#FFFFFF] border border-[#E5DFD5] text-xs font-bold text-[#B08D57] rounded-sm text-center"
                    />
                    <input
                      type="text"
                      value={st.title}
                      onChange={(e) => {
                        setIsDirty(true);
                        const next = [...(formData.howWeWorkSteps || [])];
                        next[idx] = { ...next[idx], title: e.target.value };
                        setFormData({ ...formData, howWeWorkSteps: next });
                      }}
                      className="flex-1 px-2 py-1 bg-[#FFFFFF] border border-[#E5DFD5] text-xs font-bold text-[#172B46] rounded-sm"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={st.description}
                    onChange={(e) => {
                      setIsDirty(true);
                      const next = [...(formData.howWeWorkSteps || [])];
                      next[idx] = { ...next[idx], description: e.target.value };
                      setFormData({ ...formData, howWeWorkSteps: next });
                    }}
                    className="w-full px-2.5 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 1.7 DEDICATED ABOUT US PAGE (/about) CMS */}
        {formData.aboutPageData && (
          <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-sm border border-[#E5DFD5] shadow-2xs space-y-5">
            <h2 className="text-sm font-sans font-bold text-[#172B46] border-b border-[#E5DFD5] pb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#B08D57]" />
              <span>Dedicated About Us Page (/about) Content</span>
            </h2>

            {[
              {
                label: "Section 1 — About Vantage Wealth",
                hKey: "section1Heading" as const,
                sKey: "section1Subheading" as const,
                bKey: "section1Body" as const,
              },
              {
                label: "Section 2 — Who We Serve",
                hKey: "section2Heading" as const,
                sKey: "section2Subheading" as const,
                bKey: "section2Body" as const,
              },
              {
                label: "Section 3 — Why Vantage Wealth",
                hKey: "section3Heading" as const,
                sKey: "section3Subheading" as const,
                bKey: "section3Body" as const,
              },
              {
                label: "Section 4 — Our Approach & Commitment",
                hKey: "section4Heading" as const,
                sKey: "section4Subheading" as const,
                bKey: "section4Body" as const,
              },
              {
                label: "Section 5 — Our Leadership Team",
                hKey: "section5Heading" as const,
                sKey: "section5Subheading" as const,
                bKey: "section5Intro" as const,
              },
            ].map((sec, idx) => (
              <div
                key={sec.hKey}
                className={`${idx > 0 ? "border-t border-[#E5DFD5] pt-4" : ""} space-y-3`}
              >
                <span className="block text-xs font-bold uppercase tracking-wider text-[#172B46]">
                  {sec.label}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={formData.aboutPageData?.[sec.hKey] || ""}
                    onChange={(e) => {
                      setIsDirty(true);
                      setFormData({
                        ...formData,
                        aboutPageData: {
                          ...formData.aboutPageData!,
                          [sec.hKey]: e.target.value,
                        },
                      });
                    }}
                    placeholder="Section Heading"
                    className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs font-semibold text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
                  />
                  <input
                    type="text"
                    value={formData.aboutPageData?.[sec.sKey] || ""}
                    onChange={(e) => {
                      setIsDirty(true);
                      setFormData({
                        ...formData,
                        aboutPageData: {
                          ...formData.aboutPageData!,
                          [sec.sKey]: e.target.value,
                        },
                      });
                    }}
                    placeholder="Section Subheading"
                    className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
                  />
                </div>
                <textarea
                  rows={4}
                  value={formData.aboutPageData?.[sec.bKey] || ""}
                  onChange={(e) => {
                    setIsDirty(true);
                    setFormData({
                      ...formData,
                      aboutPageData: {
                        ...formData.aboutPageData!,
                        [sec.bKey]: e.target.value,
                      },
                    });
                  }}
                  placeholder="Separate multiple paragraphs with a blank line."
                  className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
                />
              </div>
            ))}

            <div className="border-t border-[#E5DFD5] pt-4 space-y-3">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#172B46]">
                Mentors Subsection Header (Profiles managed under Admin &rarr; Team with Mentor role)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={formData.aboutPageData?.mentorsHeading || ""}
                  onChange={(e) => {
                    setIsDirty(true);
                    setFormData({
                      ...formData,
                      aboutPageData: {
                        ...formData.aboutPageData!,
                        mentorsHeading: e.target.value,
                      },
                    });
                  }}
                  placeholder="Our Mentors"
                  className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs font-semibold text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
                />
                <input
                  type="text"
                  value={formData.aboutPageData?.mentorsSubheading || ""}
                  onChange={(e) => {
                    setIsDirty(true);
                    setFormData({
                      ...formData,
                      aboutPageData: {
                        ...formData.aboutPageData!,
                        mentorsSubheading: e.target.value,
                      },
                    });
                  }}
                  placeholder="Experienced Perspectives Guiding Our Practice."
                  className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm focus:outline-none focus:border-[#B08D57]"
                />
              </div>
            </div>
          </div>
        )}

        {/* 2. CORPORATE IDENTITY */}
        <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-sm border border-[#E5DFD5] shadow-2xs space-y-4">
          <h2 className="text-sm font-sans font-bold text-[#172B46] border-b border-[#E5DFD5] pb-2 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-[#B08D57]" />
            <span>Corporate Identity &amp; Metadata</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                Company Name *
              </label>
              <input
                type="text"
                required
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                Global Tagline / Slogan
              </label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
              />
            </div>
          </div>
        </div>

        {/* 3. CONTACT & ADVISORY CHANNELS */}
        <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-sm border border-[#E5DFD5] shadow-2xs space-y-4">
          <h2 className="text-sm font-sans font-bold text-[#172B46] border-b border-[#E5DFD5] pb-2 flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#B08D57]" />
            <span>Contact &amp; Advisory Channels</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                Telephone Hotline
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                Primary Contact Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
              Registered Physical Address
            </label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => {
                setIsDirty(true);
                setFormData({ ...formData, address: e.target.value });
              }}
              className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
            />
          </div>

          {/* WhatsApp Floating Contact Widget Subsection */}
          <div className="border-t border-[#E5DFD5] pt-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#172B46]">
                  WhatsApp Floating Contact Widget
                </h3>
                <p className="text-[11px] text-[#172B46]/65 mt-0.5">
                  Displays a bottom-left WhatsApp launcher on public pages when enabled with a valid click-to-chat URL.
                </p>
              </div>
              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none shrink-0">
                <input
                  type="checkbox"
                  checked={Boolean(formData.whatsappEnabled)}
                  onChange={(e) => {
                    setIsDirty(true);
                    setFormData({ ...formData, whatsappEnabled: e.target.checked });
                  }}
                  className="sr-only peer"
                />
                <span className="relative w-10 h-5 bg-[#E5DFD5] peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#B08D57] rounded-full peer peer-checked:bg-[#25D366] transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-transform peer-checked:after:translate-x-5" />
                <span className="text-xs font-semibold text-[#172B46]">
                  {formData.whatsappEnabled ? "Enabled" : "Disabled"}
                </span>
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                WhatsApp Destination URL
              </label>
              <input
                type="url"
                value={formData.whatsappUrl || ""}
                onChange={(e) => {
                  setIsDirty(true);
                  setFormData({ ...formData, whatsappUrl: e.target.value });
                }}
                placeholder="https://wa.me/919XXXXXXXXX"
                className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs font-mono text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
              />
              {formData.whatsappUrl &&
              formData.whatsappUrl.trim().length > 0 &&
              !isValidWhatsAppUrl(formData.whatsappUrl) ? (
                <p className="text-[11px] text-red-600 mt-1">
                  Enter a valid https://wa.me/919XXXXXXXXX or https://api.whatsapp.com/send?phone=... URL.
                </p>
              ) : (
                <p className="text-[11px] text-[#172B46]/55 mt-1">
                  Accepted formats: https://wa.me/919XXXXXXXXX or https://api.whatsapp.com/send?phone=919XXXXXXXXX
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                  Optional Pre-filled Message
                </label>
                <input
                  type="text"
                  value={formData.whatsappMessage || ""}
                  onChange={(e) => {
                    setIsDirty(true);
                    setFormData({ ...formData, whatsappMessage: e.target.value });
                  }}
                  placeholder="Hello Vantage Wealth, I would like to connect regarding wealth advisory."
                  className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                  Tooltip Text
                </label>
                <input
                  type="text"
                  value={formData.whatsappTooltip || ""}
                  onChange={(e) => {
                    setIsDirty(true);
                    setFormData({ ...formData, whatsappTooltip: e.target.value });
                  }}
                  placeholder="Chat with us on WhatsApp"
                  className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 4. LEGAL & GLOBAL ROUTING */}
        <div className="bg-[#FFFFFF] p-6 sm:p-7 rounded-sm border border-[#E5DFD5] shadow-2xs space-y-4">
          <h2 className="text-sm font-sans font-bold text-[#172B46] border-b border-[#E5DFD5] pb-2 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#B08D57]" />
            <span>Legal &amp; Routing</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                Default Consultation Route
              </label>
              <input
                type="text"
                value={formData.consultationUrl}
                onChange={(e) => setFormData({ ...formData, consultationUrl: e.target.value })}
                className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs font-mono text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#172B46] mb-1">
                Copyright Notice
              </label>
              <input
                type="text"
                value={formData.copyrightNotice}
                onChange={(e) => setFormData({ ...formData, copyrightNotice: e.target.value })}
                className="w-full px-3.5 py-2 bg-[#F7F5F0]/60 border border-[#E5DFD5] text-xs text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
              />
            </div>
          </div>
        </div>
      </form>

      {/* MEDIA LIBRARY SELECTION MODAL */}
      {showMediaModal && (
        <div className="fixed inset-0 z-50 bg-[#172B46]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] rounded-sm max-w-3xl w-full p-6 shadow-2xl border border-[#E5DFD5] space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5DFD5]">
              <div>
                <h3 className="text-base font-semibold text-[#172B46]">
                  Select {mediaTarget === "about" ? "Homepage About Section" : "Homepage Hero"} Photograph from Media Library
                </h3>
                <p className="text-[11px] text-[#172B46]/60">
                  Select a curated asset or upload a new high-resolution photo.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowMediaModal(false)}
                className="p-1 hover:bg-[#F7F5F0] rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5 text-[#172B46]" />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 p-2">
              {loadingMedia ? (
                <div className="py-12 text-center text-xs text-[#172B46]/60">
                  Loading media library assets...
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {/* Curated Presets */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsDirty(true);
                      if (mediaTarget === "about") {
                        setFormData((prev) => ({
                          ...prev,
                          aboutImageUrl: "/images/home/hero-advisory.png",
                          aboutImageAlt: "Vantage Wealth Senior Advisory Counsel",
                        }));
                      } else {
                        setFormData((prev) => ({
                          ...prev,
                          heroImageUrl: "/images/home/hero-advisory.png",
                          heroImageAlt: "Vantage Wealth Senior Advisory Counsel",
                        }));
                      }
                      setShowMediaModal(false);
                    }}
                    className="group flex flex-col items-center p-2 rounded-sm border border-[#E5DFD5] hover:border-[#B08D57] transition-all text-left cursor-pointer"
                  >
                    <div className="w-full h-24 relative bg-[#F7F5F0] rounded-xs overflow-hidden mb-2">
                      <Image
                        src="/images/home/hero-advisory.png"
                        alt="Hero Advisory Preset"
                        fill
                        sizes="160px"
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-[#172B46] line-clamp-1 w-full">
                      Hero Advisory Counsel
                    </span>
                    <span className="text-[9px] text-[#B08D57] uppercase font-bold tracking-wider">
                      Preset
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsDirty(true);
                      if (mediaTarget === "about") {
                        setFormData((prev) => ({
                          ...prev,
                          aboutImageUrl: "/images/about/vantage-headquarters.png",
                          aboutImageAlt: "Vantage Wealth Architectural Office",
                        }));
                      } else {
                        setFormData((prev) => ({
                          ...prev,
                          heroImageUrl: "/images/about/vantage-headquarters.png",
                          heroImageAlt: "Vantage Wealth Architectural Office",
                        }));
                      }
                      setShowMediaModal(false);
                    }}
                    className="group flex flex-col items-center p-2 rounded-sm border border-[#E5DFD5] hover:border-[#B08D57] transition-all text-left cursor-pointer"
                  >
                    <div className="w-full h-24 relative bg-[#F7F5F0] rounded-xs overflow-hidden mb-2">
                      <Image
                        src="/images/about/vantage-headquarters.png"
                        alt="Headquarters Preset"
                        fill
                        sizes="160px"
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-[#172B46] line-clamp-1 w-full">
                      Office Headquarters
                    </span>
                    <span className="text-[9px] text-[#B08D57] uppercase font-bold tracking-wider">
                      Preset
                    </span>
                  </button>

                  {/* Uploaded Media Items */}
                  {mediaItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setIsDirty(true);
                        if (mediaTarget === "about") {
                          setFormData((prev) => ({
                            ...prev,
                            aboutImageUrl: item.url,
                            aboutImageAlt: item.altText || item.originalName,
                          }));
                        } else {
                          setFormData((prev) => ({
                            ...prev,
                            heroImageUrl: item.url,
                            heroImageAlt: item.altText || item.originalName,
                          }));
                        }
                        setShowMediaModal(false);
                      }}
                      className="group flex flex-col items-center p-2 rounded-sm border border-[#E5DFD5] hover:border-[#B08D57] transition-all text-left cursor-pointer"
                    >
                      <div className="w-full h-24 relative bg-[#F7F5F0] rounded-xs overflow-hidden mb-2">
                        <Image
                          src={item.url}
                          alt={item.altText || item.filename}
                          fill
                          sizes="160px"
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <span className="text-[11px] font-semibold text-[#172B46] line-clamp-1 w-full">
                        {item.altText || item.originalName}
                      </span>
                      <span className="text-[9px] text-[#172B46]/50">
                        {item.mimeType}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#E5DFD5] flex items-center justify-between">
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#172B46] text-[#FFFFFF] text-xs font-semibold rounded-xs hover:bg-[#B08D57] transition-colors cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-[#C9A975]" />
                <span>Upload New File to Media Library</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, mediaTarget)}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={() => setShowMediaModal(false)}
                className="px-4 py-1.5 border border-[#E5DFD5] text-xs font-semibold text-[#172B46] hover:bg-[#F7F5F0] rounded-sm cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

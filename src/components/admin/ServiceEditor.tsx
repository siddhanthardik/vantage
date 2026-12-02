"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Save,
  CheckCircle,
  Eye,
  ArrowLeft,
  Trash2,
  Plus,
  AlertCircle,
  ImageIcon,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import {
  ServiceItem,
  ServiceFormData,
  ServiceBenefit,
  ServiceFeature,
  ServiceProcessStep,
  ServiceAudienceItem,
  ServiceFaqItem,
  ServicePillar,
} from "@/types/service";
import MediaPickerModal from "./MediaPickerModal";
import { normalizePhotoUrl } from "@/lib/team/formatters";

interface ServiceEditorProps {
  initialData?: ServiceItem;
  isNew?: boolean;
}

type EditorSectionId =
  | "intro"
  | "content"
  | "process"
  | "audience"
  | "faqs"
  | "cta"
  | "seo";

type ImageTarget =
  | "thumbnailImage"
  | "heroImage"
  | "ogImage"
  | { type: "featureImage"; index: number }
  | null;

const EDITOR_SECTIONS: Array<{ id: EditorSectionId; number: string; label: string }> = [
  { id: "intro", number: "1", label: "Page Introduction" },
  { id: "content", number: "2", label: "Service Content" },
  { id: "process", number: "3", label: "How We Work" },
  { id: "audience", number: "4", label: "Who We Help" },
  { id: "faqs", number: "5", label: "FAQs" },
  { id: "cta", number: "6", label: "Closing Consultation" },
  { id: "seo", number: "7", label: "SEO & Publishing" },
];

const AVAILABLE_ICONS = [
  "LineChart",
  "ShieldCheck",
  "Sprout",
  "Users",
  "Layers",
  "Key",
  "Briefcase",
  "TrendingUp",
  "Lock",
  "Landmark",
  "Compass",
  "Target",
  "FileText",
  "Home",
  "Armchair",
  "ClipboardList",
  "BarChart3",
  "RotateCcw",
];

function moveArrayItem<T>(items: T[], fromIndex: number, direction: -1 | 1): T[] {
  const toIndex = fromIndex + direction;
  if (toIndex < 0 || toIndex >= items.length) return items;
  const copy = [...items];
  const [moved] = copy.splice(fromIndex, 1);
  copy.splice(toIndex, 0, moved);
  return copy;
}

interface RepeatableControlsProps {
  index: number;
  total: number;
  isConfirmingDelete: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRequestDelete: () => void;
  onConfirmDelete: () => void;
  onCancelDelete: () => void;
}

function RepeatableControls({
  index,
  total,
  isConfirmingDelete,
  onMoveUp,
  onMoveDown,
  onRequestDelete,
  onConfirmDelete,
  onCancelDelete,
}: RepeatableControlsProps) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={onMoveUp}
        disabled={index === 0}
        className="p-1.5 border border-[#E5DFD5] bg-[#FFFFFF] text-[#172B46]/70 hover:text-[#172B46] hover:border-[#B08D57] rounded-xs disabled:opacity-30 cursor-pointer"
        title="Move up"
      >
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={onMoveDown}
        disabled={index === total - 1}
        className="p-1.5 border border-[#E5DFD5] bg-[#FFFFFF] text-[#172B46]/70 hover:text-[#172B46] hover:border-[#B08D57] rounded-xs disabled:opacity-30 cursor-pointer"
        title="Move down"
      >
        <ArrowDown className="w-3.5 h-3.5" />
      </button>

      {isConfirmingDelete ? (
        <div className="flex items-center gap-1 ml-1">
          <button
            type="button"
            onClick={onConfirmDelete}
            className="px-2 py-1 bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-xs hover:bg-red-700 cursor-pointer"
          >
            Confirm
          </button>
          <button
            type="button"
            onClick={onCancelDelete}
            className="px-2 py-1 bg-[#FFFFFF] border border-[#E5DFD5] text-[#172B46] text-[10px] font-semibold rounded-xs hover:bg-[#F7F5F0] cursor-pointer"
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={onRequestDelete}
          className="p-1.5 border border-red-200 bg-[#FFFFFF] text-red-600 hover:bg-red-50 rounded-xs ml-1 cursor-pointer"
          title="Delete item"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

export default function ServiceEditor({ initialData, isNew = false }: ServiceEditorProps) {
  const router = useRouter();

  const [activeSection, setActiveSection] = useState<EditorSectionId>("intro");
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [imagePickerTarget, setImagePickerTarget] = useState<ImageTarget>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [pendingItemDelete, setPendingItemDelete] = useState<{ group: string; index: number } | null>(null);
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

  const [formData, setFormData] = useState<ServiceFormData>({
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    shortDesc: initialData?.shortDesc || "",
    fullDesc: initialData?.fullDesc || "",
    heroHeading: initialData?.heroHeading || "",
    heroSubtext: initialData?.heroSubtext || "",
    heroImage: initialData?.heroImage || "/images/services/investment-advisory-hero.png",
    heroImageAlt: initialData?.heroImageAlt || "",
    thumbnailImage: initialData?.thumbnailImage || "/images/services/investment-advisory.png",
    thumbnailAlt: initialData?.thumbnailAlt || "",
    iconName: initialData?.iconName || "LineChart",
    pillarCategory: initialData?.pillarCategory || "PERFORM",
    pillarOrder: initialData?.pillarOrder ?? 1,
    contentHeading: initialData?.contentHeading || "",
    benefits: Array.isArray(initialData?.benefits) ? initialData.benefits : [],
    features: Array.isArray(initialData?.features) ? initialData.features : [],
    processHeading: initialData?.processHeading || "",
    processSubtext: initialData?.processSubtext || "",
    processSteps: Array.isArray(initialData?.processSteps) ? initialData.processSteps : [],
    whoWeHelpHeading: initialData?.whoWeHelpHeading || "Who We Help",
    whoWeHelp: Array.isArray(initialData?.whoWeHelp) ? initialData.whoWeHelp : [],
    faqs: Array.isArray(initialData?.faqs) ? initialData.faqs : [],
    ctaHeading: initialData?.ctaHeading || "",
    ctaDescription: initialData?.ctaDescription || "",
    ctaButtonText: initialData?.ctaButtonText || "Book a Consultation",
    ctaButtonUrl: initialData?.ctaButtonUrl || "/consultation",
    seoTitle: initialData?.seoTitle || "",
    seoDescription: initialData?.seoDescription || "",
    ogImage: initialData?.ogImage || "",
    status: initialData?.status || "DRAFT",
    displayOrder: initialData?.displayOrder ?? 1,
  });

  const updateField = <K extends keyof ServiceFormData>(key: K, value: ServiceFormData[K]) => {
    setIsDirty(true);
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleTitleChange = (val: string) => {
    setIsDirty(true);
    setFormData((prev) => {
      const next = { ...prev, title: val };
      if (isNew && !prev.slug) {
        next.slug = val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
      }
      if (!prev.heroHeading) {
        next.heroHeading = val;
      }
      return next;
    });
  };

  // Repeatable group helpers
  const updateBenefit = (index: number, field: keyof ServiceBenefit, val: string) => {
    const list = [...(formData.benefits || [])];
    list[index] = { ...list[index], [field]: val };
    updateField("benefits", list);
  };

  const updateFeature = (index: number, field: keyof ServiceFeature, val: string) => {
    const list = [...(formData.features || [])];
    list[index] = { ...list[index], [field]: val };
    updateField("features", list);
  };

  const updateProcessStep = (index: number, field: keyof ServiceProcessStep, val: string | number) => {
    const list = [...(formData.processSteps || [])];
    list[index] = { ...list[index], [field]: val };
    updateField("processSteps", list);
  };

  const reorderProcessSteps = (fromIndex: number, dir: -1 | 1) => {
    const moved = moveArrayItem(formData.processSteps || [], fromIndex, dir).map((s, idx) => ({
      ...s,
      step: idx + 1,
    }));
    updateField("processSteps", moved);
  };

  const updateAudience = (index: number, field: keyof ServiceAudienceItem, val: string) => {
    const list = [...(formData.whoWeHelp || [])];
    list[index] = { ...list[index], [field]: val };
    updateField("whoWeHelp", list);
  };

  const updateFaq = (index: number, field: keyof ServiceFaqItem, val: string) => {
    const list = [...(formData.faqs || [])];
    list[index] = { ...list[index], [field]: val };
    updateField("faqs", list);
  };

  const handleSave = async (overrideStatus?: "DRAFT" | "PUBLISHED") => {
    setNotification(null);

    if (!formData.title.trim()) {
      setNotification({ type: "error", text: "Service Name is required." });
      setActiveSection("intro");
      return;
    }
    if (!formData.slug.trim()) {
      setNotification({ type: "error", text: "URL Slug is required." });
      setActiveSection("intro");
      return;
    }
    if (!formData.shortDesc.trim()) {
      setNotification({ type: "error", text: "Card Short Description is required." });
      setActiveSection("intro");
      return;
    }

    setLoading(true);
    const payload: ServiceFormData = {
      ...formData,
      status: overrideStatus || formData.status,
    };

    try {
      const url = isNew ? "/api/admin/services" : `/api/admin/services/${initialData?.id}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const resData = await res.json();
      if (!res.ok) {
        throw new Error(resData.error || "Failed to save service.");
      }

      setNotification({
        type: "success",
        text: `Service "${payload.title}" saved successfully (${payload.status}).`,
      });
      setIsDirty(false);

      if (isNew && resData.service?.id) {
        setTimeout(() => {
          router.push(`/admin/services/${resData.service.id}/edit`);
        }, 800);
      } else {
        setFormData((prev) => ({ ...prev, status: payload.status }));
      }
    } catch (err: any) {
      setNotification({ type: "error", text: err.message || "Failed to save service." });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteService = async () => {
    if (!initialData?.id) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/services/${initialData.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete service");
      router.push("/admin/services");
    } catch (err: any) {
      setNotification({ type: "error", text: err.message || "Failed to delete service." });
      setLoading(false);
      setDeleteConfirmOpen(false);
    }
  };

  const isConfirming = (group: string, index: number) =>
    pendingItemDelete?.group === group && pendingItemDelete?.index === index;

  return (
    <div className="space-y-6 w-full pb-24">
      {/* Header & Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5DFD5]">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/services"
            className="p-2 border border-[#E5DFD5] bg-[#FFFFFF] hover:bg-[#F7F5F0] rounded-sm text-[#172B46] transition-colors"
            title="Back to Services"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#B08D57]">
              {isNew ? "Create New Service" : "Edit Financial Service"}
            </span>
            <h1 className="text-2xl font-sans font-bold text-[#172B46] mt-0.5">
              {formData.title || "Untitled Service"}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!isNew && formData.slug && (
            <Link
              href={`/services/${formData.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 border border-[#172B46]/30 bg-[#FFFFFF] text-[#172B46] hover:border-[#B08D57] hover:text-[#B08D57] px-3.5 py-2 rounded-sm text-xs font-semibold tracking-wider transition-colors"
            >
              <Eye className="w-3.5 h-3.5" /> View Public Page
            </Link>
          )}

          <button
            type="button"
            onClick={() => handleSave("DRAFT")}
            disabled={loading}
            className="inline-flex items-center gap-1.5 border border-[#E5DFD5] bg-[#FFFFFF] hover:bg-[#F7F5F0] text-[#172B46] px-4 py-2 rounded-sm text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer disabled:opacity-50"
          >
            Save Draft
          </button>

          <button
            type="button"
            onClick={() => handleSave("PUBLISHED")}
            disabled={loading}
            className="inline-flex items-center gap-1.5 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] px-5 py-2 rounded-sm text-xs font-bold tracking-wider uppercase transition-all shadow-xs cursor-pointer disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5 text-[#C9A975]" />
            {formData.status === "PUBLISHED" ? "Save & Update Live" : "Publish Service"}
          </button>

          {!isNew && (
            <button
              type="button"
              onClick={() => setDeleteConfirmOpen(true)}
              className="p-2 border border-red-200 text-red-600 hover:bg-red-50 rounded-sm transition-colors cursor-pointer"
              title="Delete Service"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Status Toast */}
      {notification && (
        <div
          className={`p-4 rounded-sm border-l-4 flex items-center justify-between text-xs ${
            notification.type === "success"
              ? "bg-green-50 border-green-600 text-green-900"
              : "bg-red-50 border-red-600 text-red-900"
          }`}
        >
          <div className="flex items-center gap-2">
            {notification.type === "success" ? (
              <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            )}
            <span>{notification.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotification(null)}
            className="text-xs font-bold uppercase tracking-wider hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 7-Section Step Navigation */}
      <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-t-sm p-2 flex flex-wrap gap-1.5">
        {EDITOR_SECTIONS.map((sec) => {
          const active = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => {
                setPendingItemDelete(null);
                setActiveSection(sec.id);
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xs text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? "bg-[#172B46] text-[#FFFFFF]"
                  : "bg-[#F7F5F0]/70 text-[#172B46]/75 hover:bg-[#F7F5F0] hover:text-[#172B46]"
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                  active ? "bg-[#B08D57] text-[#FFFFFF]" : "bg-[#E5DFD5] text-[#172B46]"
                }`}
              >
                {sec.number}
              </span>
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* Section Body */}
      <div className="bg-[#FFFFFF] p-6 sm:p-8 rounded-b-sm border border-t-0 border-[#E5DFD5] shadow-xs space-y-6">
        {/* 1. PAGE INTRODUCTION */}
        {activeSection === "intro" && (
          <div className="space-y-6">
            <div className="border-b border-[#E5DFD5] pb-3">
              <h2 className="text-base font-bold text-[#172B46]">1. Page Introduction &amp; Homepage Card</h2>
              <p className="text-xs text-[#172B46]/65 mt-0.5">
                Controls the service name, homepage pillar placement, hero banner, and summary card.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  Service Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g. Retirement Planning"
                  className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  Page URL Address *
                </label>
                <div className="flex items-center">
                  <span className="px-3 py-2.5 bg-[#E5DFD5]/60 text-xs text-[#172B46]/70 border border-r-0 border-[#E5DFD5] rounded-l-sm font-mono">
                    /services/
                  </span>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) =>
                      updateField(
                        "slug",
                        e.target.value
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/^-|-$/g, "")
                      )
                    }
                    className="w-full px-3 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-r-sm font-mono"
                  />
                </div>
                <p className="text-[11px] text-[#172B46]/60 mt-1">
                  Avoid changing this on live services unless necessary so existing links stay valid.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  3P Philosophy Pillar *
                </label>
                <select
                  value={formData.pillarCategory || "PERFORM"}
                  onChange={(e) => updateField("pillarCategory", e.target.value as ServicePillar)}
                  className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm font-semibold text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                >
                  <option value="PROTECT">PROTECT — Safeguard What Matters</option>
                  <option value="PERFORM">PERFORM — Make Your Capital Work</option>
                  <option value="PRESERVE">PRESERVE — Secure Your Financial Future</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  Order Within Pillar
                </label>
                <input
                  type="number"
                  min={0}
                  value={formData.pillarOrder ?? 1}
                  onChange={(e) => updateField("pillarOrder", parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[#E5DFD5]">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  Page Hero Heading
                </label>
                <input
                  type="text"
                  value={formData.heroHeading || ""}
                  onChange={(e) => updateField("heroHeading", e.target.value)}
                  placeholder={formData.title || "Main headline at top of service page"}
                  className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  Page Hero Introduction
                </label>
                <textarea
                  rows={2}
                  value={formData.heroSubtext || ""}
                  onChange={(e) => updateField("heroSubtext", e.target.value)}
                  placeholder="Brief 1-2 sentence introduction shown below the hero heading."
                  className="w-full px-4 py-2 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>
            </div>

            {/* Hero Image */}
            <div className="p-4 bg-[#FAF8F5] border border-[#E5DFD5] rounded-sm space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46]">
                Page Hero Photograph
              </label>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="w-44 h-24 relative bg-[#FFFFFF] rounded-sm overflow-hidden border border-[#E5DFD5] shrink-0">
                  <Image
                    src={formData.heroImage || "/images/services/investment-advisory-hero.png"}
                    alt={formData.heroImageAlt || formData.title || "Hero preview"}
                    fill
                    sizes="176px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 w-full space-y-2.5">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={formData.heroImage || ""}
                      onChange={(e) => updateField("heroImage", e.target.value)}
                      className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E5DFD5] text-xs font-mono text-[#172B46] rounded-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setImagePickerTarget("heroImage")}
                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] text-xs font-semibold rounded-sm whitespace-nowrap transition-colors cursor-pointer"
                    >
                      <ImageIcon className="w-3.5 h-3.5" /> Media Library
                    </button>
                  </div>
                  <input
                    type="text"
                    value={formData.heroImageAlt || ""}
                    onChange={(e) => updateField("heroImageAlt", e.target.value)}
                    placeholder="Hero image description (alt text for accessibility)"
                    className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm"
                  />
                </div>
              </div>
            </div>

            {/* Homepage Card Presentation */}
            <div className="p-4 bg-[#FAF8F5] border border-[#E5DFD5] rounded-sm space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  Homepage Card Summary Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={formData.shortDesc}
                  onChange={(e) => updateField("shortDesc", e.target.value)}
                  placeholder="Concise 1-2 sentence summary shown on the homepage and services directory."
                  className="w-full px-4 py-2 bg-[#FFFFFF] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="w-36 h-22 relative bg-[#FFFFFF] rounded-sm overflow-hidden border border-[#E5DFD5] shrink-0">
                  <Image
                    src={formData.thumbnailImage || "/images/services/investment-advisory.png"}
                    alt={formData.thumbnailAlt || formData.title || "Card preview"}
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 w-full space-y-2.5">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={formData.thumbnailImage || ""}
                      onChange={(e) => updateField("thumbnailImage", e.target.value)}
                      className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E5DFD5] text-xs font-mono text-[#172B46] rounded-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setImagePickerTarget("thumbnailImage")}
                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] text-xs font-semibold rounded-sm whitespace-nowrap transition-colors cursor-pointer"
                    >
                      <ImageIcon className="w-3.5 h-3.5" /> Media Library
                    </button>
                  </div>
                  <input
                    type="text"
                    value={formData.thumbnailAlt || ""}
                    onChange={(e) => updateField("thumbnailAlt", e.target.value)}
                    placeholder="Card image description (alt text)"
                    className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. SERVICE CONTENT */}
        {activeSection === "content" && (
          <div className="space-y-8">
            <div className="border-b border-[#E5DFD5] pb-3">
              <h2 className="text-base font-bold text-[#172B46]">2. Service Content, Key Benefits &amp; Scope Cards</h2>
              <p className="text-xs text-[#172B46]/65 mt-0.5">
                Explain what this service covers, why it matters, and the key solutions offered.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  Introduction Section Heading
                </label>
                <input
                  type="text"
                  value={formData.contentHeading || ""}
                  onChange={(e) => updateField("contentHeading", e.target.value)}
                  placeholder={`Why ${formData.title || "This Service"} Matters`}
                  className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  Main Narrative
                </label>
                <textarea
                  rows={4}
                  value={formData.fullDesc || ""}
                  onChange={(e) => updateField("fullDesc", e.target.value)}
                  placeholder="Write in clear, everyday language explaining how Vantage Wealth helps clients in this area."
                  className="w-full px-4 py-3 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm leading-relaxed"
                />
              </div>
            </div>

            {/* Key Benefits (Repeatable) */}
            <div className="space-y-4 pt-4 border-t border-[#E5DFD5]">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#172B46]">Key Benefits &amp; Advantages</h3>
                  <p className="text-xs text-[#172B46]/60">Displayed beside the main narrative (recommended: 4 items).</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateField("benefits", [
                      ...(formData.benefits || []),
                      { title: "New Benefit", description: "Describe how this helps the client.", icon: "CheckCircle2" },
                    ])
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] rounded-sm text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Benefit
                </button>
              </div>

              {(formData.benefits || []).length === 0 ? (
                <div className="p-6 text-center text-xs text-[#172B46]/60 bg-[#FAF8F5] border border-dashed border-[#E5DFD5] rounded-sm">
                  No benefits added yet. Click &ldquo;Add Benefit&rdquo; to create one.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(formData.benefits || []).map((benefit, idx) => (
                    <div key={idx} className="p-4 bg-[#FAF8F5] border border-[#E5DFD5] rounded-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase text-[#B08D57] tracking-wider">
                          Benefit #{idx + 1}
                        </span>
                        <RepeatableControls
                          index={idx}
                          total={(formData.benefits || []).length}
                          isConfirmingDelete={isConfirming("benefits", idx)}
                          onMoveUp={() => updateField("benefits", moveArrayItem(formData.benefits || [], idx, -1))}
                          onMoveDown={() => updateField("benefits", moveArrayItem(formData.benefits || [], idx, 1))}
                          onRequestDelete={() => setPendingItemDelete({ group: "benefits", index: idx })}
                          onConfirmDelete={() => {
                            const next = [...(formData.benefits || [])];
                            next.splice(idx, 1);
                            updateField("benefits", next);
                            setPendingItemDelete(null);
                          }}
                          onCancelDelete={() => setPendingItemDelete(null)}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={benefit.title}
                          onChange={(e) => updateBenefit(idx, "title", e.target.value)}
                          placeholder="Benefit Title"
                          className="sm:col-span-2 px-3 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs font-semibold text-[#172B46] rounded-sm"
                        />
                        <select
                          value={benefit.icon || "CheckCircle2"}
                          onChange={(e) => updateBenefit(idx, "icon", e.target.value)}
                          className="px-2 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm"
                        >
                          {AVAILABLE_ICONS.map((ic) => (
                            <option key={ic} value={ic}>
                              {ic}
                            </option>
                          ))}
                        </select>
                      </div>

                      <textarea
                        rows={2}
                        value={benefit.description}
                        onChange={(e) => updateBenefit(idx, "description", e.target.value)}
                        placeholder="Short explanation in plain language"
                        className="w-full px-3 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Service Scope Cards / Features (Repeatable) */}
            <div className="space-y-4 pt-6 border-t border-[#E5DFD5]">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-[#172B46]">Service Scope Cards (What This Covers)</h3>
                  <p className="text-xs text-[#172B46]/60">
                    Solution cards shown in the Solutions section (e.g. Term Life, Mutual Funds, LAS, SWP).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateField("features", [
                      ...(formData.features || []),
                      {
                        title: "New Solution Area",
                        description: "Describe this specific solution area.",
                        image: formData.thumbnailImage || "/images/services/investment-advisory.png",
                        icon: "Compass",
                      },
                    ])
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] rounded-sm text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Solution Card
                </button>
              </div>

              {(formData.features || []).length === 0 ? (
                <div className="p-6 text-center text-xs text-[#172B46]/60 bg-[#FAF8F5] border border-dashed border-[#E5DFD5] rounded-sm">
                  No solution cards added. Section will stay hidden until at least one card is added.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(formData.features || []).map((feat, idx) => (
                    <div key={idx} className="p-4 bg-[#FAF8F5] border border-[#E5DFD5] rounded-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase text-[#B08D57] tracking-wider">
                          Solution Card #{idx + 1}
                        </span>
                        <RepeatableControls
                          index={idx}
                          total={(formData.features || []).length}
                          isConfirmingDelete={isConfirming("features", idx)}
                          onMoveUp={() => updateField("features", moveArrayItem(formData.features || [], idx, -1))}
                          onMoveDown={() => updateField("features", moveArrayItem(formData.features || [], idx, 1))}
                          onRequestDelete={() => setPendingItemDelete({ group: "features", index: idx })}
                          onConfirmDelete={() => {
                            const next = [...(formData.features || [])];
                            next.splice(idx, 1);
                            updateField("features", next);
                            setPendingItemDelete(null);
                          }}
                          onCancelDelete={() => setPendingItemDelete(null)}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={feat.title}
                          onChange={(e) => updateFeature(idx, "title", e.target.value)}
                          placeholder="Solution Title"
                          className="sm:col-span-2 px-3 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs font-semibold text-[#172B46] rounded-sm"
                        />
                        <select
                          value={feat.icon || "Compass"}
                          onChange={(e) => updateFeature(idx, "icon", e.target.value)}
                          className="px-2 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm"
                        >
                          {AVAILABLE_ICONS.map((ic) => (
                            <option key={ic} value={ic}>
                              {ic}
                            </option>
                          ))}
                        </select>
                      </div>

                      <textarea
                        rows={2}
                        value={feat.description}
                        onChange={(e) => updateFeature(idx, "description", e.target.value)}
                        placeholder="Solution description"
                        className="w-full px-3 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm"
                      />

                      <div className="flex items-center gap-2.5 pt-1">
                        <div className="w-16 h-10 relative bg-[#FFFFFF] rounded-xs overflow-hidden border border-[#E5DFD5] shrink-0">
                          {feat.image && (
                            <Image src={feat.image} alt={feat.title} fill sizes="64px" className="object-cover" />
                          )}
                        </div>
                        <input
                          type="text"
                          value={feat.image || ""}
                          onChange={(e) => updateFeature(idx, "image", e.target.value)}
                          placeholder="/images/services/..."
                          className="flex-1 px-2.5 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-[11px] font-mono text-[#172B46] rounded-sm"
                        />
                        <button
                          type="button"
                          onClick={() => setImagePickerTarget({ type: "featureImage", index: idx })}
                          className="px-2.5 py-1.5 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] text-[11px] font-semibold rounded-sm whitespace-nowrap cursor-pointer"
                        >
                          Choose
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 3. HOW WE WORK */}
        {activeSection === "process" && (
          <div className="space-y-6">
            <div className="border-b border-[#E5DFD5] pb-3">
              <h2 className="text-base font-bold text-[#172B46]">3. How We Work (Step-by-Step Process)</h2>
              <p className="text-xs text-[#172B46]/65 mt-0.5">
                Customize the heading and numbered steps explaining how your team works with clients on this service.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  Process Section Heading
                </label>
                <input
                  type="text"
                  value={formData.processHeading || ""}
                  onChange={(e) => updateField("processHeading", e.target.value)}
                  placeholder="e.g. How We Work"
                  className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  Supporting Description
                </label>
                <input
                  type="text"
                  value={formData.processSubtext || ""}
                  onChange={(e) => updateField("processSubtext", e.target.value)}
                  placeholder="A calm, clear process focused on your long-term goals."
                  className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <h3 className="text-sm font-bold text-[#172B46]">Process Steps</h3>
              <button
                type="button"
                onClick={() => {
                  const list = formData.processSteps || [];
                  updateField("processSteps", [
                    ...list,
                    { step: list.length + 1, title: `Step ${list.length + 1}`, description: "Describe this step." },
                  ]);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] rounded-sm text-xs font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Step
              </button>
            </div>

            {(formData.processSteps || []).length === 0 ? (
              <div className="p-6 text-center text-xs text-[#172B46]/60 bg-[#FAF8F5] border border-dashed border-[#E5DFD5] rounded-sm">
                No process steps configured. Add steps above to display the How We Work section.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(formData.processSteps || []).map((step, idx) => (
                  <div key={idx} className="p-4 bg-[#FAF8F5] border border-[#E5DFD5] rounded-sm space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#B08D57]">Step 0{idx + 1}</span>
                      <RepeatableControls
                        index={idx}
                        total={(formData.processSteps || []).length}
                        isConfirmingDelete={isConfirming("processSteps", idx)}
                        onMoveUp={() => reorderProcessSteps(idx, -1)}
                        onMoveDown={() => reorderProcessSteps(idx, 1)}
                        onRequestDelete={() => setPendingItemDelete({ group: "processSteps", index: idx })}
                        onConfirmDelete={() => {
                          const next = [...(formData.processSteps || [])];
                          next.splice(idx, 1);
                          updateField(
                            "processSteps",
                            next.map((s, i) => ({ ...s, step: i + 1 }))
                          );
                          setPendingItemDelete(null);
                        }}
                        onCancelDelete={() => setPendingItemDelete(null)}
                      />
                    </div>
                    <input
                      type="text"
                      value={step.title}
                      onChange={(e) => updateProcessStep(idx, "title", e.target.value)}
                      placeholder="Step Title"
                      className="w-full px-3 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs font-semibold text-[#172B46] rounded-sm"
                    />
                    <textarea
                      rows={2}
                      value={step.description}
                      onChange={(e) => updateProcessStep(idx, "description", e.target.value)}
                      placeholder="Step Description"
                      className="w-full px-3 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 4. WHO WE HELP */}
        {activeSection === "audience" && (
          <div className="space-y-6">
            <div className="border-b border-[#E5DFD5] pb-3">
              <h2 className="text-base font-bold text-[#172B46]">4. Who We Help</h2>
              <p className="text-xs text-[#172B46]/65 mt-0.5">
                Highlight the types of individuals, families, or business owners who benefit most from this service.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                Section Heading
              </label>
              <input
                type="text"
                value={formData.whoWeHelpHeading || ""}
                onChange={(e) => updateField("whoWeHelpHeading", e.target.value)}
                placeholder="Who We Help"
                className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
              />
            </div>

            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#172B46]">Client Profiles</h3>
              <button
                type="button"
                onClick={() =>
                  updateField("whoWeHelp", [
                    ...(formData.whoWeHelp || []),
                    { title: "New Client Profile", description: "Describe who this helps and in what situation." },
                  ])
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] rounded-sm text-xs font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Audience Card
              </button>
            </div>

            {(formData.whoWeHelp || []).length === 0 ? (
              <div className="p-6 text-center text-xs text-[#172B46]/60 bg-[#FAF8F5] border border-dashed border-[#E5DFD5] rounded-sm">
                No audience cards added. This section will remain hidden on the public page until items are added.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(formData.whoWeHelp || []).map((item, idx) => (
                  <div key={idx} className="p-4 bg-[#FAF8F5] border border-[#E5DFD5] rounded-sm space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase text-[#B08D57] tracking-wider">
                        Profile #{idx + 1}
                      </span>
                      <RepeatableControls
                        index={idx}
                        total={(formData.whoWeHelp || []).length}
                        isConfirmingDelete={isConfirming("whoWeHelp", idx)}
                        onMoveUp={() => updateField("whoWeHelp", moveArrayItem(formData.whoWeHelp || [], idx, -1))}
                        onMoveDown={() => updateField("whoWeHelp", moveArrayItem(formData.whoWeHelp || [], idx, 1))}
                        onRequestDelete={() => setPendingItemDelete({ group: "whoWeHelp", index: idx })}
                        onConfirmDelete={() => {
                          const next = [...(formData.whoWeHelp || [])];
                          next.splice(idx, 1);
                          updateField("whoWeHelp", next);
                          setPendingItemDelete(null);
                        }}
                        onCancelDelete={() => setPendingItemDelete(null)}
                      />
                    </div>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => updateAudience(idx, "title", e.target.value)}
                      placeholder="e.g. Mid-Career Professionals"
                      className="w-full px-3 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs font-semibold text-[#172B46] rounded-sm"
                    />
                    <textarea
                      rows={2}
                      value={item.description}
                      onChange={(e) => updateAudience(idx, "description", e.target.value)}
                      placeholder="How this service helps them"
                      className="w-full px-3 py-1.5 bg-[#FFFFFF] border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 5. FREQUENTLY ASKED QUESTIONS */}
        {activeSection === "faqs" && (
          <div className="space-y-6">
            <div className="border-b border-[#E5DFD5] pb-3 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#172B46]">5. Frequently Asked Questions</h2>
                <p className="text-xs text-[#172B46]/65 mt-0.5">
                  Answer common client questions in clear, everyday language.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  updateField("faqs", [
                    ...(formData.faqs || []),
                    { question: "New Question?", answer: "Clear, helpful answer." },
                  ])
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] rounded-sm text-xs font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add FAQ
              </button>
            </div>

            {(formData.faqs || []).length === 0 ? (
              <div className="p-6 text-center text-xs text-[#172B46]/60 bg-[#FAF8F5] border border-dashed border-[#E5DFD5] rounded-sm">
                No FAQs added yet. The FAQ section will remain hidden on the public page until at least one question is added.
              </div>
            ) : (
              <div className="space-y-4">
                {(formData.faqs || []).map((faq, idx) => (
                  <div key={idx} className="p-4 bg-[#FAF8F5] border border-[#E5DFD5] rounded-sm space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase text-[#B08D57] tracking-wider">
                        FAQ #{idx + 1}
                      </span>
                      <RepeatableControls
                        index={idx}
                        total={(formData.faqs || []).length}
                        isConfirmingDelete={isConfirming("faqs", idx)}
                        onMoveUp={() => updateField("faqs", moveArrayItem(formData.faqs || [], idx, -1))}
                        onMoveDown={() => updateField("faqs", moveArrayItem(formData.faqs || [], idx, 1))}
                        onRequestDelete={() => setPendingItemDelete({ group: "faqs", index: idx })}
                        onConfirmDelete={() => {
                          const next = [...(formData.faqs || [])];
                          next.splice(idx, 1);
                          updateField("faqs", next);
                          setPendingItemDelete(null);
                        }}
                        onCancelDelete={() => setPendingItemDelete(null)}
                      />
                    </div>
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) => updateFaq(idx, "question", e.target.value)}
                      placeholder="Question"
                      className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E5DFD5] text-xs font-semibold text-[#172B46] rounded-sm"
                    />
                    <textarea
                      rows={3}
                      value={faq.answer}
                      onChange={(e) => updateFaq(idx, "answer", e.target.value)}
                      placeholder="Plain-language answer"
                      className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E5DFD5] text-xs text-[#172B46] rounded-sm"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 6. CLOSING CONSULTATION SECTION */}
        {activeSection === "cta" && (
          <div className="space-y-6">
            <div className="border-b border-[#E5DFD5] pb-3">
              <h2 className="text-base font-bold text-[#172B46]">6. Closing Consultation Section</h2>
              <p className="text-xs text-[#172B46]/65 mt-0.5">
                Configure the dark-navy consultation banner at the bottom of the service page.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  Closing Banner Heading
                </label>
                <input
                  type="text"
                  value={formData.ctaHeading || ""}
                  onChange={(e) => updateField("ctaHeading", e.target.value)}
                  placeholder={`Let's Build Your ${formData.title || "Wealth"} Plan`}
                  className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  Supporting Description
                </label>
                <textarea
                  rows={2}
                  value={formData.ctaDescription || ""}
                  onChange={(e) => updateField("ctaDescription", e.target.value)}
                  placeholder="Talk to our advisors and get a personalised financial roadmap for your family goals."
                  className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                    Button Label
                  </label>
                  <input
                    type="text"
                    value={formData.ctaButtonText || ""}
                    onChange={(e) => updateField("ctaButtonText", e.target.value)}
                    placeholder="Book a Consultation"
                    className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                    Button Destination URL
                  </label>
                  <input
                    type="text"
                    value={formData.ctaButtonUrl || ""}
                    onChange={(e) => updateField("ctaButtonUrl", e.target.value)}
                    placeholder={`/consultation?service=${formData.slug || ""}`}
                    className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-xs font-mono text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 7. SEO & PUBLISHING */}
        {activeSection === "seo" && (
          <div className="space-y-6">
            <div className="border-b border-[#E5DFD5] pb-3">
              <h2 className="text-base font-bold text-[#172B46]">7. SEO &amp; Publishing Settings</h2>
              <p className="text-xs text-[#172B46]/65 mt-0.5">
                Control public visibility, menu ordering, Google search snippets, and social sharing previews.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  Publication Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => updateField("status", e.target.value as "DRAFT" | "PUBLISHED" | "ARCHIVED")}
                  className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm font-semibold text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                >
                  <option value="DRAFT">Draft (Hidden from public visitors)</option>
                  <option value="PUBLISHED">Published (Visible on site &amp; navigation)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                  Menu &amp; Directory Order
                </label>
                <input
                  type="number"
                  value={formData.displayOrder}
                  onChange={(e) => updateField("displayOrder", parseInt(e.target.value) || 1)}
                  className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                SEO Meta Title
              </label>
              <input
                type="text"
                value={formData.seoTitle || ""}
                onChange={(e) => updateField("seoTitle", e.target.value)}
                placeholder={`${formData.title || "Service"} | Vantage Wealth`}
                className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
              />
              <p className="text-[11px] text-[#172B46]/60 mt-1">Recommended: 50–60 characters.</p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                SEO Meta Description
              </label>
              <textarea
                rows={3}
                value={formData.seoDescription || ""}
                onChange={(e) => updateField("seoDescription", e.target.value)}
                placeholder="Clear summary for Google search results."
                className="w-full px-4 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-sm text-[#172B46] focus:outline-none focus:border-[#B08D57] rounded-sm"
              />
              <p className="text-[11px] text-[#172B46]/60 mt-1">Recommended: 140–160 characters.</p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#172B46] mb-1.5">
                Social Sharing Image (Open Graph)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={formData.ogImage || ""}
                  onChange={(e) => updateField("ogImage", e.target.value)}
                  placeholder="/images/services/..."
                  className="w-full px-3 py-2.5 bg-[#F7F5F0] border border-[#E5DFD5] text-xs font-mono text-[#172B46] rounded-sm"
                />
                <button
                  type="button"
                  onClick={() => setImagePickerTarget("ogImage")}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] text-xs font-semibold rounded-sm whitespace-nowrap transition-colors cursor-pointer"
                >
                  <ImageIcon className="w-3.5 h-3.5" /> Media Library
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Bottom Save Bar */}
      <div className="fixed bottom-0 left-0 md:left-64 right-0 bg-[#FFFFFF] border-t border-[#E5DFD5] p-4 px-6 flex items-center justify-between shadow-lg z-40">
        <div className="flex items-center gap-2">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              formData.status === "PUBLISHED" ? "bg-green-600" : "bg-amber-500"
            }`}
          />
          <span className="text-xs font-semibold text-[#172B46]">
            Status: {formData.status === "PUBLISHED" ? "Live & Published" : "Draft (Hidden)"}
            {isDirty && <span className="ml-2 text-amber-700">• Unsaved changes</span>}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleSave("DRAFT")}
            disabled={loading}
            className="px-4 py-2 border border-[#E5DFD5] bg-[#FFFFFF] hover:bg-[#F7F5F0] text-[#172B46] text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors cursor-pointer disabled:opacity-50"
          >
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => handleSave("PUBLISHED")}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#172B46] hover:bg-[#B08D57] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider rounded-sm transition-colors shadow-xs cursor-pointer disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5 text-[#C9A975]" />
            {formData.status === "PUBLISHED" ? "Save & Update Live" : "Publish Service"}
          </button>
        </div>
      </div>

      {/* Media Library Picker Modal */}
      <MediaPickerModal
        isOpen={!!imagePickerTarget}
        onClose={() => setImagePickerTarget(null)}
        onSelect={(media) => {
          if (imagePickerTarget) {
            const canonicalUrl = normalizePhotoUrl(media.url);
            if (typeof imagePickerTarget === "object" && imagePickerTarget.type === "featureImage") {
              updateFeature(imagePickerTarget.index, "image", canonicalUrl);
            } else if (imagePickerTarget === "thumbnailImage") {
              setIsDirty(true);
              setFormData((prev) => ({
                ...prev,
                thumbnailImage: canonicalUrl,
                ...(media.altText ? { thumbnailAlt: media.altText } : {}),
              }));
            } else if (imagePickerTarget === "heroImage") {
              setIsDirty(true);
              setFormData((prev) => ({
                ...prev,
                heroImage: canonicalUrl,
                ...(media.altText ? { heroImageAlt: media.altText } : {}),
                ...(!prev.ogImage ? { ogImage: canonicalUrl } : {}),
              }));
            } else if (imagePickerTarget === "ogImage") {
              updateField("ogImage", canonicalUrl);
            }
          }
          setImagePickerTarget(null);
        }}
        title="Select Image from Media Library"
      />

      {/* Delete Service Confirmation Modal */}
      {deleteConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-[#172B46]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] rounded-sm max-w-md w-full p-6 shadow-2xl border border-[#E5DFD5] space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <div className="p-2 bg-red-100 rounded-full">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-sans font-bold text-[#172B46]">Delete Service Permanently?</h3>
            </div>

            <p className="text-xs text-[#172B46]/80 leading-relaxed font-light">
              Are you sure you want to delete <strong>&ldquo;{formData.title}&rdquo;</strong>? This will remove its public page and navigation entries.
            </p>

            <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#E5DFD5]">
              <button
                type="button"
                onClick={() => setDeleteConfirmOpen(false)}
                disabled={loading}
                className="px-4 py-2 border border-[#E5DFD5] text-xs font-semibold text-[#172B46] hover:bg-[#F7F5F0] rounded-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteService}
                disabled={loading}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-xs font-bold uppercase tracking-wider text-white rounded-sm shadow-xs cursor-pointer"
              >
                {loading ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

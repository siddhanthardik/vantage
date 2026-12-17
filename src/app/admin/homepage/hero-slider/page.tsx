"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Edit3,
  Eye,
  Image as ImageIcon,
  Layers,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import MediaPickerModal from "@/components/admin/MediaPickerModal";
import type {
  HeroCtaStyle,
  HeroOverlayIntensity,
  HeroSlideFormData,
  HeroSlideItem,
  HeroSliderSettings,
  HeroTextAlignment,
  HeroTextPosition,
} from "@/types/heroSlide";

const EMPTY_FORM: HeroSlideFormData = {
  eyebrow: "",
  headline: "",
  description: "",
  desktopImage: "",
  mobileImage: "",
  imageAlt: "",
  primaryCtaEnabled: true,
  primaryCtaLabel: "Book a Consultation",
  primaryCtaUrl: "/consultation",
  primaryCtaStyle: "primary",
  primaryCtaNewTab: false,
  secondaryCtaEnabled: false,
  secondaryCtaLabel: "Explore Our Services",
  secondaryCtaUrl: "/services",
  secondaryCtaStyle: "secondary",
  secondaryCtaNewTab: false,
  textAlignment: "left",
  textPosition: "center",
  overlayIntensity: "medium",
  displayOrder: 0,
  isPublished: false,
};

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB (matches /api/admin/media)

interface UploadBoxProps {
  label: string;
  required?: boolean;
  value: string;
  altText: string;
  onChange: (url: string) => void;
  onOpenLibrary: () => void;
}

function SlideImageUploader({
  label,
  required,
  value,
  altText,
  onChange,
  onOpenLibrary,
}: UploadBoxProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleFile = (file: File) => {
    setFeedback(null);
    if (!ALLOWED_TYPES.includes(file.type.toLowerCase())) {
      setFeedback({
        type: "error",
        message: "Unsupported file format. Please upload JPG, PNG, or WebP.",
      });
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setFeedback({
        type: "error",
        message: `File size (${(file.size / (1024 * 1024)).toFixed(2)} MB) exceeds 5 MB limit.`,
      });
      return;
    }

    setUploading(true);
    setProgress(0);

    const fd = new FormData();
    fd.append("file", file);
    if (altText.trim()) fd.append("altText", altText.trim());

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/media");
    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable) {
        setProgress(Math.round((ev.loaded / ev.total) * 100));
      }
    };
    xhr.onload = () => {
      setUploading(false);
      try {
        const res = JSON.parse(xhr.responseText || "{}");
        if (xhr.status >= 200 && xhr.status < 300 && res.media?.url) {
          onChange(res.media.url);
          setProgress(100);
          setFeedback({
            type: "success",
            message: "Image uploaded to Media Library.",
          });
        } else {
          setFeedback({
            type: "error",
            message: res.error || "Upload failed.",
          });
        }
      } catch {
        setFeedback({ type: "error", message: "Unexpected upload response." });
      }
    };
    xhr.onerror = () => {
      setUploading(false);
      setFeedback({ type: "error", message: "Network error during upload." });
    };
    xhr.send(fd);
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-[#172B46]">
        {label} {required ? "*" : "(optional)"}
      </label>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
          e.target.value = "";
        }}
      />

      {value ? (
        <div className="border border-[#E5DFD5] rounded-sm p-3 bg-[#F7F5F0]/50 space-y-2.5">
          <div className="relative aspect-[16/7] w-full overflow-hidden rounded-sm bg-[#FFFFFF] border border-[#E5DFD5]">
            <img
              src={value}
              alt={altText || label}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-[#172B46]/65 truncate max-w-[200px]">
              {value}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={uploading}
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#172B46] hover:bg-[#1E3A5F] text-[#FFFFFF] rounded-sm text-[11px] font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                Replace
              </button>
              <button
                type="button"
                onClick={onOpenLibrary}
                className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#E5DFD5] bg-[#FFFFFF] hover:border-[#B08D57] text-[#172B46] rounded-sm text-[11px] font-semibold cursor-pointer"
              >
                <ImageIcon className="w-3 h-3" />
                Library
              </button>
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setFeedback(null);
                }}
                className="inline-flex items-center gap-1 px-2 py-1 border border-red-200 text-red-700 hover:bg-red-50 rounded-sm text-[11px] font-semibold cursor-pointer"
              >
                <X className="w-3 h-3" />
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            const f = e.dataTransfer.files?.[0];
            if (f) handleFile(f);
          }}
          className={`border-2 border-dashed rounded-sm p-4 text-center transition-colors ${
            dragging
              ? "border-[#B08D57] bg-[#F7F5F0]"
              : "border-[#E5DFD5] bg-[#F7F5F0]/40"
          }`}
        >
          <Upload className="w-5 h-5 text-[#B08D57] mx-auto mb-1.5" />
          <p className="text-xs font-semibold text-[#172B46]">
            Drag &amp; drop or upload from computer
          </p>
          <p className="text-[11px] text-[#172B46]/60 mt-0.5">
            JPG, PNG, or WebP (max 5 MB)
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-3">
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 bg-[#172B46] hover:bg-[#1E3A5F] text-[#FFFFFF] px-3 py-1.5 rounded-sm text-[11px] font-semibold uppercase tracking-wider cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload Image
            </button>
            <button
              type="button"
              disabled={uploading}
              onClick={onOpenLibrary}
              className="inline-flex items-center gap-1.5 border border-[#E5DFD5] bg-[#FFFFFF] hover:border-[#B08D57] text-[#172B46] px-3 py-1.5 rounded-sm text-[11px] font-semibold cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              Media Library
            </button>
          </div>
        </div>
      )}

      {uploading && (
        <div className="space-y-1">
          <div className="flex justify-between text-[11px] text-[#172B46]">
            <span>Uploading...</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-1.5 bg-[#E5DFD5] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#B08D57] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {feedback && (
        <p
          className={`text-xs font-medium px-2.5 py-1.5 rounded-sm ${
            feedback.type === "success"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {feedback.message}
        </p>
      )}
    </div>
  );
}

export default function AdminHeroSliderPage() {
  const [slides, setSlides] = useState<HeroSlideItem[]>([]);
  const [settings, setSettings] = useState<HeroSliderSettings>({
    heroSliderEnabled: true,
    heroSliderAutoplay: true,
    heroSliderDurationMs: 6000,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<HeroSlideFormData>(EMPTY_FORM);
  const [previewSlide, setPreviewSlide] = useState<HeroSlideFormData | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<HeroSlideItem | null>(null);
  const [mediaTarget, setMediaTarget] = useState<"desktop" | "mobile" | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/hero-slides", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load hero slider data.");
      const data = await res.json();
      setSlides(data.slides || []);
      if (data.settings) setSettings(data.settings);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleSaveSettings = async () => {
    setSavingSettings(true);
    setError(null);
    setSuccessMsg(null);
    try {
      const res = await fetch("/api/admin/hero-slides/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update settings.");
      setSettings(data.settings);
      setSuccessMsg("Slider settings saved.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save settings.");
    } finally {
      setSavingSettings(false);
    }
  };

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, displayOrder: slides.length });
    setError(null);
    setModalOpen(true);
  };

  const openEdit = (s: HeroSlideItem) => {
    setEditingId(s.id);
    setForm({
      eyebrow: s.eyebrow || "",
      headline: s.headline,
      description: s.description,
      desktopImage: s.desktopImage,
      mobileImage: s.mobileImage || "",
      imageAlt: s.imageAlt || "",
      primaryCtaEnabled: s.primaryCtaEnabled,
      primaryCtaLabel: s.primaryCtaLabel || "",
      primaryCtaUrl: s.primaryCtaUrl || "",
      primaryCtaStyle: (s.primaryCtaStyle as HeroCtaStyle) || "primary",
      primaryCtaNewTab: s.primaryCtaNewTab,
      secondaryCtaEnabled: s.secondaryCtaEnabled,
      secondaryCtaLabel: s.secondaryCtaLabel || "",
      secondaryCtaUrl: s.secondaryCtaUrl || "",
      secondaryCtaStyle: (s.secondaryCtaStyle as HeroCtaStyle) || "secondary",
      secondaryCtaNewTab: s.secondaryCtaNewTab,
      textAlignment: (s.textAlignment as HeroTextAlignment) || "left",
      textPosition: (s.textPosition as HeroTextPosition) || "center",
      overlayIntensity: (s.overlayIntensity as HeroOverlayIntensity) || "medium",
      displayOrder: s.displayOrder,
      isPublished: s.isPublished,
    });
    setError(null);
    setModalOpen(true);
  };

  const handleSaveSlide = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!form.headline.trim()) {
      setError("Slide headline is required.");
      return;
    }
    if (!form.desktopImage.trim()) {
      setError("Desktop background image is required.");
      return;
    }

    setSaving(true);
    try {
      const url = editingId
        ? `/api/admin/hero-slides/${editingId}`
        : "/api/admin/hero-slides";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save slide.");
      setModalOpen(false);
      setSuccessMsg(editingId ? "Hero slide updated." : "Hero slide created.");
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save slide.");
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (s: HeroSlideItem) => {
    try {
      const res = await fetch(`/api/admin/hero-slides/${s.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: !s.isPublished }),
      });
      if (!res.ok) throw new Error("Failed to toggle publish status.");
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status.");
    }
  };

  const moveSlide = async (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= slides.length) return;
    const reordered = [...slides];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(target, 0, moved);
    setSlides(reordered);

    try {
      const res = await fetch("/api/admin/hero-slides/reorder", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderedIds: reordered.map((x) => x.id) }),
      });
      if (!res.ok) throw new Error("Failed to reorder slides.");
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reorder.");
      await loadAll();
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await fetch(`/api/admin/hero-slides/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete slide.");
      setDeleteTarget(null);
      setSuccessMsg("Hero slide deleted.");
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete slide.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#172B46]">
            Homepage Hero Slider
          </h1>
          <p className="text-sm text-[#172B46]/70 mt-1">
            Manage full-width homepage hero slides, CTA buttons, mobile imagery, and autoplay behaviour.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#172B46] hover:bg-[#1E3A5F] text-[#FFFFFF] px-4 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add New Slide
        </button>
      </div>

      {/* Feedback */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-sm text-sm flex items-center justify-between">
          <span>{error}</span>
          <button type="button" onClick={() => setError(null)} className="cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-sm text-sm flex items-center justify-between">
          <span>{successMsg}</span>
          <button type="button" onClick={() => setSuccessMsg(null)} className="cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Global Slider Settings */}
      <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-[#172B46]">
              Slider Configuration
            </h2>
            <p className="text-xs text-[#172B46]/65 mt-0.5">
              When disabled or when no slides are published, the homepage displays the fallback Business Settings hero.
            </p>
          </div>
          <button
            type="button"
            disabled={savingSettings}
            onClick={handleSaveSettings}
            className="inline-flex items-center gap-1.5 bg-[#B08D57] hover:bg-[#9B7A46] text-[#FFFFFF] px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-60 shrink-0"
          >
            {savingSettings ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            Save Settings
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E5DFD5]/70 items-center">
          <label className="inline-flex items-center gap-2 text-sm text-[#172B46] cursor-pointer">
            <input
              type="checkbox"
              checked={settings.heroSliderEnabled}
              onChange={(e) =>
                setSettings({ ...settings, heroSliderEnabled: e.target.checked })
              }
            />
            Enable Hero Slider
          </label>

          <label className="inline-flex items-center gap-2 text-sm text-[#172B46] cursor-pointer">
            <input
              type="checkbox"
              checked={settings.heroSliderAutoplay}
              onChange={(e) =>
                setSettings({ ...settings, heroSliderAutoplay: e.target.checked })
              }
            />
            Enable Autoplay
          </label>

          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-[#172B46] shrink-0">
              Slide Duration (sec):
            </label>
            <input
              type="number"
              min={2}
              max={15}
              value={Math.round(settings.heroSliderDurationMs / 1000)}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  heroSliderDurationMs:
                    (Number.parseInt(e.target.value || "6", 10) || 6) * 1000,
                })
              }
              className="w-20 px-2.5 py-1.5 text-sm border border-[#E5DFD5] rounded-sm"
            />
          </div>
        </div>
      </div>

      {/* Slides List */}
      {loading ? (
        <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-12 text-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#B08D57] mx-auto" />
        </div>
      ) : slides.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-12 text-center space-y-3">
          <Layers className="w-8 h-8 text-[#B08D57]/60 mx-auto" />
          <p className="text-base font-medium text-[#172B46]">
            No Hero Slides Configured Yet
          </p>
          <p className="text-sm text-[#172B46]/65 max-w-md mx-auto">
            Add your first hero slide to replace the static homepage hero with a full-width editorial slider.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0">
                <div className="relative w-full sm:w-44 aspect-[16/9] bg-[#F7F5F0] rounded-sm overflow-hidden border border-[#E5DFD5] shrink-0">
                  <img
                    src={slide.desktopImage}
                    alt={slide.imageAlt || slide.headline}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-sm ${
                        slide.isPublished
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {slide.isPublished ? "Published" : "Draft"}
                    </span>
                    <span className="text-[11px] text-[#172B46]/55">
                      Order #{idx + 1} • Align: {slide.textAlignment} • Overlay: {slide.overlayIntensity}
                    </span>
                  </div>
                  {slide.eyebrow && (
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#B08D57]">
                      {slide.eyebrow}
                    </p>
                  )}
                  <h3 className="text-base font-semibold text-[#172B46] truncate">
                    {slide.headline}
                  </h3>
                  <p className="text-xs text-[#172B46]/70 line-clamp-2">
                    {slide.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveSlide(idx, -1)}
                  className="p-1.5 border border-[#E5DFD5] rounded-sm text-[#172B46]/70 hover:text-[#172B46] disabled:opacity-30 cursor-pointer"
                  title="Move Up"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={idx === slides.length - 1}
                  onClick={() => moveSlide(idx, 1)}
                  className="p-1.5 border border-[#E5DFD5] rounded-sm text-[#172B46]/70 hover:text-[#172B46] disabled:opacity-30 cursor-pointer"
                  title="Move Down"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => togglePublish(slide)}
                  className="px-3 py-1.5 border border-[#E5DFD5] rounded-sm text-xs font-medium text-[#172B46] hover:border-[#172B46] cursor-pointer"
                >
                  {slide.isPublished ? "Unpublish" : "Publish"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPreviewSlide({
                      eyebrow: slide.eyebrow || "",
                      headline: slide.headline,
                      description: slide.description,
                      desktopImage: slide.desktopImage,
                      mobileImage: slide.mobileImage || "",
                      imageAlt: slide.imageAlt || "",
                      primaryCtaEnabled: slide.primaryCtaEnabled,
                      primaryCtaLabel: slide.primaryCtaLabel || "",
                      primaryCtaUrl: slide.primaryCtaUrl || "",
                      primaryCtaStyle: (slide.primaryCtaStyle as HeroCtaStyle) || "primary",
                      primaryCtaNewTab: slide.primaryCtaNewTab,
                      secondaryCtaEnabled: slide.secondaryCtaEnabled,
                      secondaryCtaLabel: slide.secondaryCtaLabel || "",
                      secondaryCtaUrl: slide.secondaryCtaUrl || "",
                      secondaryCtaStyle: (slide.secondaryCtaStyle as HeroCtaStyle) || "secondary",
                      secondaryCtaNewTab: slide.secondaryCtaNewTab,
                      textAlignment: (slide.textAlignment as HeroTextAlignment) || "left",
                      textPosition: (slide.textPosition as HeroTextPosition) || "center",
                      overlayIntensity: (slide.overlayIntensity as HeroOverlayIntensity) || "medium",
                      displayOrder: slide.displayOrder,
                      isPublished: slide.isPublished,
                    })
                  }
                  className="p-1.5 text-[#172B46]/70 hover:text-[#172B46] cursor-pointer"
                  title="Preview Slide"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(slide)}
                  className="p-1.5 text-[#172B46]/70 hover:text-[#B08D57] cursor-pointer"
                  title="Edit Slide"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(slide)}
                  className="p-1.5 text-red-600/80 hover:text-red-700 cursor-pointer"
                  title="Delete Slide"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Slide Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm max-w-3xl w-full p-6 space-y-5 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E5DFD5] pb-3">
              <h2 className="text-lg font-semibold text-[#172B46]">
                {editingId ? "Edit Hero Slide" : "Add Hero Slide"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-[#172B46]/60 hover:text-[#172B46] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSlide} className="space-y-5">
              {/* Images */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SlideImageUploader
                  label="Desktop Background Image"
                  required
                  value={form.desktopImage}
                  altText={form.imageAlt || form.headline}
                  onChange={(url) => setForm({ ...form, desktopImage: url })}
                  onOpenLibrary={() => setMediaTarget("desktop")}
                />
                <SlideImageUploader
                  label="Mobile Background Image"
                  value={form.mobileImage}
                  altText={form.imageAlt || form.headline}
                  onChange={(url) => setForm({ ...form, mobileImage: url })}
                  onOpenLibrary={() => setMediaTarget("mobile")}
                />
              </div>

              {/* Content */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Eyebrow Text (optional)
                  </label>
                  <input
                    type="text"
                    value={form.eyebrow}
                    onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
                    placeholder="e.g. VANTAGE WEALTH ADVISORY"
                    className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Image Alt Text (accessibility)
                  </label>
                  <input
                    type="text"
                    value={form.imageAlt}
                    onChange={(e) => setForm({ ...form, imageAlt: e.target.value })}
                    placeholder="Describe the background photograph"
                    className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B46] mb-1">
                  Slide Headline *
                </label>
                <input
                  type="text"
                  required
                  value={form.headline}
                  onChange={(e) => setForm({ ...form, headline: e.target.value })}
                  placeholder="A Clearer Perspective on Your Wealth."
                  className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B46] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm"
                />
              </div>

              {/* Layout & Overlay */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E5DFD5]">
                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Text Alignment
                  </label>
                  <select
                    value={form.textAlignment}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        textAlignment: e.target.value as HeroTextAlignment,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm bg-[#FFFFFF]"
                  >
                    <option value="left">Left</option>
                    <option value="center">Center</option>
                    <option value="right">Right</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Text Position
                  </label>
                  <select
                    value={form.textPosition}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        textPosition: e.target.value as HeroTextPosition,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm bg-[#FFFFFF]"
                  >
                    <option value="top">Top</option>
                    <option value="center">Center</option>
                    <option value="bottom">Bottom</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Overlay Intensity
                  </label>
                  <select
                    value={form.overlayIntensity}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        overlayIntensity: e.target.value as HeroOverlayIntensity,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm bg-[#FFFFFF]"
                  >
                    <option value="light">Light</option>
                    <option value="medium">Medium</option>
                    <option value="dark">Dark</option>
                  </select>
                </div>
              </div>

              {/* Primary CTA */}
              <div className="p-4 bg-[#F7F5F0]/55 border border-[#E5DFD5] rounded-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#172B46]">
                    Primary CTA Button
                  </span>
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-[#172B46] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.primaryCtaEnabled}
                      onChange={(e) =>
                        setForm({ ...form, primaryCtaEnabled: e.target.checked })
                      }
                    />
                    Enabled
                  </label>
                </div>
                {form.primaryCtaEnabled && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Button Text (e.g. Book a Consultation)"
                      value={form.primaryCtaLabel}
                      onChange={(e) =>
                        setForm({ ...form, primaryCtaLabel: e.target.value })
                      }
                      className="px-3 py-2 text-xs border border-[#E5DFD5] rounded-sm bg-[#FFFFFF]"
                    />
                    <input
                      type="text"
                      placeholder="Destination URL (e.g. /consultation)"
                      value={form.primaryCtaUrl}
                      onChange={(e) =>
                        setForm({ ...form, primaryCtaUrl: e.target.value })
                      }
                      className="px-3 py-2 text-xs border border-[#E5DFD5] rounded-sm bg-[#FFFFFF]"
                    />
                    <select
                      value={form.primaryCtaStyle}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          primaryCtaStyle: e.target.value as HeroCtaStyle,
                        })
                      }
                      className="px-3 py-2 text-xs border border-[#E5DFD5] rounded-sm bg-[#FFFFFF]"
                    >
                      <option value="primary">Primary (Champagne Gold)</option>
                      <option value="secondary">Secondary (Outlined)</option>
                    </select>
                    <label className="inline-flex items-center gap-2 text-xs text-[#172B46] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.primaryCtaNewTab}
                        onChange={(e) =>
                          setForm({ ...form, primaryCtaNewTab: e.target.checked })
                        }
                      />
                      Open in new tab
                    </label>
                  </div>
                )}
              </div>

              {/* Secondary CTA */}
              <div className="p-4 bg-[#F7F5F0]/55 border border-[#E5DFD5] rounded-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#172B46]">
                    Secondary CTA Button
                  </span>
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-[#172B46] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.secondaryCtaEnabled}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          secondaryCtaEnabled: e.target.checked,
                        })
                      }
                    />
                    Enabled
                  </label>
                </div>
                {form.secondaryCtaEnabled && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Button Text (e.g. Explore Our Services)"
                      value={form.secondaryCtaLabel}
                      onChange={(e) =>
                        setForm({ ...form, secondaryCtaLabel: e.target.value })
                      }
                      className="px-3 py-2 text-xs border border-[#E5DFD5] rounded-sm bg-[#FFFFFF]"
                    />
                    <input
                      type="text"
                      placeholder="Destination URL (e.g. /services)"
                      value={form.secondaryCtaUrl}
                      onChange={(e) =>
                        setForm({ ...form, secondaryCtaUrl: e.target.value })
                      }
                      className="px-3 py-2 text-xs border border-[#E5DFD5] rounded-sm bg-[#FFFFFF]"
                    />
                    <select
                      value={form.secondaryCtaStyle}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          secondaryCtaStyle: e.target.value as HeroCtaStyle,
                        })
                      }
                      className="px-3 py-2 text-xs border border-[#E5DFD5] rounded-sm bg-[#FFFFFF]"
                    >
                      <option value="secondary">Secondary (Outlined)</option>
                      <option value="primary">Primary (Champagne Gold)</option>
                    </select>
                    <label className="inline-flex items-center gap-2 text-xs text-[#172B46] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.secondaryCtaNewTab}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            secondaryCtaNewTab: e.target.checked,
                          })
                        }
                      />
                      Open in new tab
                    </label>
                  </div>
                )}
              </div>

              {/* Order & Publish */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172B46] mb-1">
                      Display Order
                    </label>
                    <input
                      type="number"
                      value={form.displayOrder}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          displayOrder:
                            Number.parseInt(e.target.value || "0", 10) || 0,
                        })
                      }
                      className="w-24 px-3 py-1.5 text-sm border border-[#E5DFD5] rounded-sm"
                    />
                  </div>
                  <label className="inline-flex items-center gap-2 text-sm text-[#172B46] cursor-pointer pt-4">
                    <input
                      type="checkbox"
                      checked={form.isPublished}
                      onChange={(e) =>
                        setForm({ ...form, isPublished: e.target.checked })
                      }
                    />
                    Publish Slide
                  </label>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPreviewSlide(form)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#E5DFD5] rounded-sm text-xs font-semibold text-[#172B46] cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 border border-[#E5DFD5] rounded-sm text-xs font-semibold text-[#172B46] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 bg-[#172B46] hover:bg-[#1E3A5F] text-[#FFFFFF] px-5 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-60"
                  >
                    {saving ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Check className="w-4 h-4" />
                    )}
                    {editingId ? "Save Slide" : "Create Slide"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Slide Preview Modal */}
      {previewSlide && (
        <div
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          onClick={() => setPreviewSlide(null)}
        >
          <div
            className="bg-[#FFFFFF] rounded-sm max-w-4xl w-full overflow-hidden border border-[#E5DFD5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#E5DFD5]">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B08D57]">
                Hero Slide Preview
              </span>
              <button
                type="button"
                onClick={() => setPreviewSlide(null)}
                className="text-[#172B46]/60 hover:text-[#172B46] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative min-h-[380px] flex items-center bg-[#172B46]">
              {previewSlide.desktopImage && (
                <img
                  src={previewSlide.desktopImage}
                  alt={previewSlide.imageAlt || previewSlide.headline}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
              <div
                className={`absolute inset-0 ${
                  previewSlide.overlayIntensity === "light"
                    ? "bg-[#0F1E33]/40"
                    : previewSlide.overlayIntensity === "dark"
                      ? "bg-[#0F1E33]/75"
                      : "bg-[#0F1E33]/55"
                }`}
              />
              <div
                className={`relative z-10 p-8 sm:p-12 max-w-2xl space-y-3 ${
                  previewSlide.textAlignment === "center"
                    ? "mx-auto text-center"
                    : previewSlide.textAlignment === "right"
                      ? "ml-auto text-right"
                      : "text-left"
                }`}
              >
                {previewSlide.eyebrow && (
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9A975]">
                    {previewSlide.eyebrow}
                  </p>
                )}
                <h2 className="text-2xl sm:text-4xl font-semibold text-[#FFFFFF]">
                  {previewSlide.headline || "Slide Headline"}
                </h2>
                {previewSlide.description && (
                  <p className="text-sm sm:text-base text-[#F7F5F0]/90">
                    {previewSlide.description}
                  </p>
                )}
                <div className="flex flex-wrap gap-3 pt-2">
                  {previewSlide.primaryCtaEnabled && previewSlide.primaryCtaLabel && (
                    <span className="px-5 py-2.5 bg-[#B08D57] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider rounded-sm">
                      {previewSlide.primaryCtaLabel}
                    </span>
                  )}
                  {previewSlide.secondaryCtaEnabled &&
                    previewSlide.secondaryCtaLabel && (
                      <span className="px-5 py-2.5 border border-[#FFFFFF]/80 text-[#FFFFFF] text-xs font-semibold rounded-sm">
                        {previewSlide.secondaryCtaLabel}
                      </span>
                    )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-semibold text-[#172B46]">
              Delete Hero Slide?
            </h3>
            <p className="text-sm text-[#172B46]/75">
              Delete <strong>{deleteTarget.headline}</strong>? The underlying Media Library image files will remain intact.
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 border border-[#E5DFD5] rounded-sm text-xs font-semibold text-[#172B46] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-[#FFFFFF] rounded-sm text-xs font-semibold cursor-pointer"
              >
                Delete Slide
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Media Picker */}
      <MediaPickerModal
        isOpen={mediaTarget !== null}
        onClose={() => setMediaTarget(null)}
        onSelect={(media) => {
          if (mediaTarget === "desktop") {
            setForm((prev) => ({
              ...prev,
              desktopImage: media.url,
              imageAlt: prev.imageAlt || media.altText || "",
            }));
          } else if (mediaTarget === "mobile") {
            setForm((prev) => ({ ...prev, mobileImage: media.url }));
          }
          setMediaTarget(null);
        }}
        title={
          mediaTarget === "mobile"
            ? "Select Mobile Hero Image"
            : "Select Desktop Hero Image"
        }
      />
    </div>
  );
}

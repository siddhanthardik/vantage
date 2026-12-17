"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Check,
  Edit3,
  Eye,
  Image as ImageIcon,
  Loader2,
  Plus,
  Quote,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import MediaPickerModal from "@/components/admin/MediaPickerModal";
import type { TestimonialFormData, TestimonialItem } from "@/types/testimonial";

const EMPTY_FORM: TestimonialFormData = {
  clientName: "",
  designation: "",
  content: "",
  rating: 5,
  image: "",
  category: "",
  testimonialDate: "",
  isFeatured: false,
  isPublished: false,
  displayOrder: 0,
};

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "PUBLISHED" | "DRAFT">("ALL");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<TestimonialFormData>(EMPTY_FORM);

  const [previewItem, setPreviewItem] = useState<TestimonialFormData | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<TestimonialItem | null>(null);
  const [mediaOpen, setMediaOpen] = useState(false);

  const loadTestimonials = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/testimonials", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load testimonials");
      const data = await res.json();
      setTestimonials(data.testimonials || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load testimonials");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTestimonials();
  }, [loadTestimonials]);

  const filtered = useMemo(() => {
    return testimonials.filter((item) => {
      if (statusFilter === "PUBLISHED" && !item.isPublished) return false;
      if (statusFilter === "DRAFT" && item.isPublished) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.clientName.toLowerCase().includes(q) ||
          (item.designation || "").toLowerCase().includes(q) ||
          (item.category || "").toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [testimonials, statusFilter, searchQuery]);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, displayOrder: testimonials.length });
    setError(null);
    setFormOpen(true);
  };

  const openEdit = (item: TestimonialItem) => {
    setEditingId(item.id);
    setForm({
      clientName: item.clientName,
      designation: item.designation || "",
      content: item.content,
      rating: item.rating,
      image: item.image || "",
      category: item.category || "",
      testimonialDate: item.testimonialDate || "",
      isFeatured: item.isFeatured,
      isPublished: item.isPublished,
      displayOrder: item.displayOrder,
    });
    setError(null);
    setFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!form.clientName.trim()) {
      setError("Client name is required.");
      return;
    }
    if (!form.content.trim()) {
      setError("Testimonial content is required.");
      return;
    }
    if (!Number.isInteger(form.rating) || form.rating < 1 || form.rating > 5) {
      setError("Rating must be between 1 and 5.");
      return;
    }

    setSaving(true);
    try {
      const url = editingId
        ? `/api/admin/testimonials/${editingId}`
        : "/api/admin/testimonials";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save testimonial");
      }
      setFormOpen(false);
      setSuccessMsg(
        editingId ? "Testimonial updated." : "Testimonial created."
      );
      await loadTestimonials();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save testimonial");
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (item: TestimonialItem) => {
    setError(null);
    try {
      const res = await fetch(`/api/admin/testimonials/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: !item.isPublished }),
      });
      if (!res.ok) throw new Error("Failed to update publish status");
      await loadTestimonials();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status");
    }
  };

  const toggleFeatured = async (item: TestimonialItem) => {
    setError(null);
    try {
      const res = await fetch(`/api/admin/testimonials/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isFeatured: !item.isFeatured }),
      });
      if (!res.ok) throw new Error("Failed to update featured status");
      await loadTestimonials();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update featured");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setError(null);
    try {
      const res = await fetch(`/api/admin/testimonials/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete testimonial");
      setDeleteTarget(null);
      setSuccessMsg("Testimonial deleted.");
      await loadTestimonials();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#172B46]">
            Client Testimonials
          </h1>
          <p className="text-sm text-[#172B46]/70 mt-1">
            Manage client feedback shown on the public Testimonials page. Only published entries appear publicly.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#172B46] hover:bg-[#1E3A5F] text-[#FFFFFF] px-4 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Testimonial
        </button>
      </div>

      {/* Feedback Banners */}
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

      {/* Search & Status Filters */}
      <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#172B46]/45 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by client name, designation, or category..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-[#E5DFD5] rounded-sm focus:outline-none focus:border-[#B08D57]"
          />
        </div>
        <div className="flex items-center gap-2">
          {(["ALL", "PUBLISHED", "DRAFT"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-1.5 rounded-sm text-xs font-semibold transition-colors cursor-pointer ${
                statusFilter === status
                  ? "bg-[#172B46] text-[#FFFFFF]"
                  : "bg-[#F7F5F0] text-[#172B46]/75 hover:text-[#172B46]"
              }`}
            >
              {status === "ALL" ? "All" : status === "PUBLISHED" ? "Published" : "Draft"}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {loading ? (
        <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-12 text-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#B08D57] mx-auto" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-12 text-center space-y-3">
          <Quote className="w-8 h-8 text-[#B08D57]/60 mx-auto" />
          <p className="text-base font-medium text-[#172B46]">
            No testimonials found
          </p>
          <p className="text-sm text-[#172B46]/65">
            Add your first verified client testimonial to get started.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.clientName}
                        className="w-10 h-10 rounded-full object-cover border border-[#E5DFD5] shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-[#172B46] text-[#B08D57] flex items-center justify-center text-xs font-bold shrink-0">
                        {item.clientName.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[#172B46] truncate">
                        {item.clientName}
                      </h3>
                      {item.designation && (
                        <p className="text-xs text-[#172B46]/65 truncate">
                          {item.designation}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-sm ${
                        item.isPublished
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {item.isPublished ? "Published" : "Draft"}
                    </span>
                    {item.isFeatured && (
                      <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-sm bg-[#B08D57]/15 text-[#B08D57] border border-[#B08D57]/30">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-[#172B46]/65">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < item.rating
                            ? "fill-[#B08D57] text-[#B08D57]"
                            : "text-[#E5DFD5]"
                        }`}
                      />
                    ))}
                  </div>
                  {item.category && <span>• {item.category}</span>}
                  <span>• Order: {item.displayOrder}</span>
                </div>

                <p className="text-sm text-[#172B46]/80 line-clamp-3 leading-relaxed">
                  {item.content}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E5DFD5]/70 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => togglePublish(item)}
                    className="px-2.5 py-1 text-xs font-medium border border-[#E5DFD5] rounded-sm hover:border-[#172B46] text-[#172B46] cursor-pointer"
                  >
                    {item.isPublished ? "Unpublish" : "Publish"}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleFeatured(item)}
                    className="px-2.5 py-1 text-xs font-medium border border-[#E5DFD5] rounded-sm hover:border-[#B08D57] text-[#172B46] cursor-pointer"
                  >
                    {item.isFeatured ? "Unfeature" : "Feature"}
                  </button>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewItem({
                        clientName: item.clientName,
                        designation: item.designation || "",
                        content: item.content,
                        rating: item.rating,
                        image: item.image || "",
                        category: item.category || "",
                        testimonialDate: item.testimonialDate || "",
                        isFeatured: item.isFeatured,
                        isPublished: item.isPublished,
                        displayOrder: item.displayOrder,
                      })
                    }
                    title="Preview"
                    className="p-1.5 text-[#172B46]/70 hover:text-[#172B46] cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    title="Edit"
                    className="p-1.5 text-[#172B46]/70 hover:text-[#B08D57] cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    title="Delete"
                    className="p-1.5 text-red-600/80 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FFFFFF] rounded-sm border border-[#E5DFD5] max-w-2xl w-full p-6 space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-[#E5DFD5] pb-3">
              <h2 className="text-lg font-semibold text-[#172B46]">
                {editingId ? "Edit Testimonial" : "Add Testimonial"}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="text-[#172B46]/60 hover:text-[#172B46] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.clientName}
                    onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm focus:outline-none focus:border-[#B08D57]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Designation / Description
                  </label>
                  <input
                    type="text"
                    value={form.designation}
                    onChange={(e) => setForm({ ...form, designation: e.target.value })}
                    placeholder="e.g. Business Owner, Gurugram"
                    className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm focus:outline-none focus:border-[#B08D57]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B46] mb-1">
                  Testimonial Content *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm focus:outline-none focus:border-[#B08D57]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Rating (1–5) *
                  </label>
                  <div className="flex items-center gap-1.5 py-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setForm({ ...form, rating: star })}
                        className="cursor-pointer"
                        aria-label={`Set rating to ${star}`}
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= form.rating
                              ? "fill-[#B08D57] text-[#B08D57]"
                              : "text-[#E5DFD5]"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-1 text-xs font-semibold text-[#172B46]">
                      {form.rating}/5
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Category (optional)
                  </label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    placeholder="e.g. Retirement Planning"
                    className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm focus:outline-none focus:border-[#B08D57]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Date (optional)
                  </label>
                  <input
                    type="text"
                    value={form.testimonialDate}
                    onChange={(e) =>
                      setForm({ ...form, testimonialDate: e.target.value })
                    }
                    placeholder="e.g. October 2026"
                    className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm focus:outline-none focus:border-[#B08D57]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Client Photograph (optional)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })}
                      placeholder="/uploads/..."
                      className="flex-1 px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm focus:outline-none focus:border-[#B08D57]"
                    />
                    <button
                      type="button"
                      onClick={() => setMediaOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#E5DFD5] rounded-sm text-xs font-semibold text-[#172B46] hover:border-[#B08D57] cursor-pointer"
                    >
                      <ImageIcon className="w-4 h-4" />
                      Library
                    </button>
                  </div>
                </div>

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
                        displayOrder: Number.parseInt(e.target.value || "0", 10) || 0,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm focus:outline-none focus:border-[#B08D57]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <label className="inline-flex items-center gap-2 text-sm text-[#172B46] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isPublished}
                    onChange={(e) =>
                      setForm({ ...form, isPublished: e.target.checked })
                    }
                    className="rounded border-[#E5DFD5]"
                  />
                  Published (visible on public website)
                </label>

                <label className="inline-flex items-center gap-2 text-sm text-[#172B46] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) =>
                      setForm({ ...form, isFeatured: e.target.checked })
                    }
                    className="rounded border-[#E5DFD5]"
                  />
                  Featured
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E5DFD5]">
                <button
                  type="button"
                  onClick={() => setPreviewItem(form)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#E5DFD5] rounded-sm text-xs font-semibold text-[#172B46] hover:border-[#B08D57] cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  Preview Card
                </button>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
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
                    {editingId ? "Save Changes" : "Create Testimonial"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="bg-[#F7F5F0] border border-[#E5DFD5] rounded-sm max-w-md w-full p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B08D57]">
                Public Card Preview
              </span>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="text-[#172B46]/60 hover:text-[#172B46] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < previewItem.rating
                          ? "fill-[#B08D57] text-[#B08D57]"
                          : "text-[#E5DFD5]"
                      }`}
                    />
                  ))}
                </div>
                {previewItem.category && (
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B08D57]">
                    {previewItem.category}
                  </span>
                )}
              </div>
              <p className="text-sm text-[#172B46]/85 leading-relaxed">
                {previewItem.content || "Testimonial text preview..."}
              </p>
              <div className="pt-4 border-t border-[#E5DFD5] flex items-center gap-3">
                {previewItem.image ? (
                  <img
                    src={previewItem.image}
                    alt={previewItem.clientName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-[#172B46] text-[#B08D57] flex items-center justify-center text-xs font-bold">
                    {(previewItem.clientName || "VW").slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-[#172B46]">
                    {previewItem.clientName || "Client Name"}
                  </p>
                  {previewItem.designation && (
                    <p className="text-xs text-[#172B46]/65">
                      {previewItem.designation}
                    </p>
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
              Delete Testimonial?
            </h3>
            <p className="text-sm text-[#172B46]/75">
              Are you sure you want to permanently delete the testimonial from{" "}
              <strong>{deleteTarget.clientName}</strong>? This cannot be undone.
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
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Media Picker Modal */}
      <MediaPickerModal
        isOpen={mediaOpen}
        onClose={() => setMediaOpen(false)}
        onSelect={(media) => {
          setForm((prev) => ({ ...prev, image: media.url }));
          setMediaOpen(false);
        }}
        title="Select Client Photograph"
      />
    </div>
  );
}

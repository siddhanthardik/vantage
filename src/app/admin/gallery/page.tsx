"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Edit3,
  FolderPlus,
  Image as ImageIcon,
  Images,
  Loader2,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import MediaPickerModal from "@/components/admin/MediaPickerModal";
import type { GalleryCategoryItem, GalleryImageItem } from "@/types/gallery";

interface ImageFormState {
  title: string;
  description: string;
  altText: string;
  imageUrl: string;
  isFeatured: boolean;
  isPublished: boolean;
  displayOrder: number;
  categoryIds: string[];
}

interface CategoryFormState {
  name: string;
  slug: string;
  description: string;
  displayOrder: number;
  isActive: boolean;
}

const EMPTY_IMAGE_FORM: ImageFormState = {
  title: "",
  description: "",
  altText: "",
  imageUrl: "",
  isFeatured: false,
  isPublished: true,
  displayOrder: 0,
  categoryIds: [],
};

const EMPTY_CATEGORY_FORM: CategoryFormState = {
  name: "",
  slug: "",
  description: "",
  displayOrder: 0,
  isActive: true,
};

const ALLOWED_UPLOAD_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB (matches server MAX_FILE_SIZE)

export default function AdminGalleryPage() {
  const [activeTab, setActiveTab] = useState<"images" | "categories">("images");
  const [categories, setCategories] = useState<GalleryCategoryItem[]>([]);
  const [images, setImages] = useState<GalleryImageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "PUBLISHED" | "DRAFT">("ALL");

  // Image modal & upload state
  const [editingImageId, setEditingImageId] = useState<string | null>(null);
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [imageForm, setImageForm] = useState<ImageFormState>(EMPTY_IMAGE_FORM);
  const [deleteImageTarget, setDeleteImageTarget] = useState<GalleryImageItem | null>(null);
  const [mediaOpen, setMediaOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [uploadFeedback, setUploadFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Category modal state
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [categoryForm, setCategoryForm] = useState<CategoryFormState>(EMPTY_CATEGORY_FORM);
  const [deleteCategoryTarget, setDeleteCategoryTarget] = useState<GalleryCategoryItem | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [catRes, imgRes] = await Promise.all([
        fetch("/api/admin/gallery/categories", { cache: "no-store" }),
        fetch("/api/admin/gallery/images", { cache: "no-store" }),
      ]);
      if (!catRes.ok || !imgRes.ok) {
        throw new Error("Failed to load gallery data");
      }
      const [catData, imgData] = await Promise.all([catRes.json(), imgRes.json()]);
      setCategories(catData.categories || []);
      setImages(imgData.images || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load gallery");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredImages = useMemo(() => {
    return images.filter((img) => {
      if (statusFilter === "PUBLISHED" && !img.isPublished) return false;
      if (statusFilter === "DRAFT" && img.isPublished) return false;
      if (categoryFilter !== "all") {
        return img.categories.some((c) => c.id === categoryFilter);
      }
      return true;
    });
  }, [images, statusFilter, categoryFilter]);

  const openCreateImage = () => {
    setEditingImageId(null);
    setImageForm({ ...EMPTY_IMAGE_FORM, displayOrder: images.length });
    setUploadFeedback(null);
    setUploadProgress(0);
    setError(null);
    setImageModalOpen(true);
  };

  const openEditImage = (img: GalleryImageItem) => {
    setEditingImageId(img.id);
    setImageForm({
      title: img.title || "",
      description: img.description || "",
      altText: img.altText || "",
      imageUrl: img.imageUrl,
      isFeatured: img.isFeatured,
      isPublished: img.isPublished,
      displayOrder: img.displayOrder,
      categoryIds: img.categories.map((c) => c.id),
    });
    setUploadFeedback(null);
    setUploadProgress(0);
    setError(null);
    setImageModalOpen(true);
  };

  const uploadLocalFile = (file: File) => {
    setUploadFeedback(null);

    if (!ALLOWED_UPLOAD_TYPES.includes(file.type.toLowerCase())) {
      setUploadFeedback({
        type: "error",
        message: "Unsupported file format. Please upload a JPG, PNG, or WebP image.",
      });
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadFeedback({
        type: "error",
        message: `File size (${(file.size / (1024 * 1024)).toFixed(2)} MB) exceeds the 5 MB limit.`,
      });
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    const formData = new FormData();
    formData.append("file", file);
    if (imageForm.altText.trim()) {
      formData.append("altText", imageForm.altText.trim());
    }

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/media");

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const pct = Math.round((event.loaded / event.total) * 100);
        setUploadProgress(pct);
      }
    };

    xhr.onload = () => {
      setUploading(false);
      try {
        const data = JSON.parse(xhr.responseText || "{}");
        if (xhr.status >= 200 && xhr.status < 300 && data.media?.url) {
          setImageForm((prev) => ({
            ...prev,
            imageUrl: data.media.url,
            altText: prev.altText || data.media.altText || file.name.replace(/\.[^.]+$/, ""),
          }));
          setUploadProgress(100);
          setUploadFeedback({
            type: "success",
            message: "Image uploaded to Media Library and ready to save.",
          });
        } else {
          setUploadFeedback({
            type: "error",
            message: data.error || "Failed to upload image.",
          });
        }
      } catch {
        setUploadFeedback({
          type: "error",
          message: "Unexpected response from upload server.",
        });
      }
    };

    xhr.onerror = () => {
      setUploading(false);
      setUploadFeedback({
        type: "error",
        message: "Network error while uploading image.",
      });
    };

    xhr.send(formData);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadLocalFile(file);
    }
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      uploadLocalFile(file);
    }
  };

  const handleSaveImage = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    if (!imageForm.imageUrl.trim()) {
      setUploadFeedback({
        type: "error",
        message: "Please upload an image from your computer or choose one from the Media Library.",
      });
      return;
    }

    setSaving(true);
    try {
      const url = editingImageId
        ? `/api/admin/gallery/images/${editingImageId}`
        : "/api/admin/gallery/images";
      const method = editingImageId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(imageForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save image");
      setImageModalOpen(false);
      setSuccessMsg(editingImageId ? "Gallery image updated." : "Gallery image added.");
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save image");
    } finally {
      setSaving(false);
    }
  };

  const toggleImagePublish = async (img: GalleryImageItem) => {
    try {
      const res = await fetch(`/api/admin/gallery/images/${img.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: !img.isPublished }),
      });
      if (!res.ok) throw new Error("Failed to update publish status");
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status");
    }
  };

  const handleDeleteImage = async () => {
    if (!deleteImageTarget) return;
    try {
      const res = await fetch(`/api/admin/gallery/images/${deleteImageTarget.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete image");
      setDeleteImageTarget(null);
      setSuccessMsg("Gallery image removed.");
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete image");
    }
  };

  const openCreateCategory = () => {
    setEditingCategoryId(null);
    setCategoryForm({ ...EMPTY_CATEGORY_FORM, displayOrder: categories.length });
    setError(null);
    setCategoryModalOpen(true);
  };

  const openEditCategory = (cat: GalleryCategoryItem) => {
    setEditingCategoryId(cat.id);
    setCategoryForm({
      name: cat.name,
      slug: cat.slug,
      description: cat.description || "",
      displayOrder: cat.displayOrder,
      isActive: cat.isActive,
    });
    setError(null);
    setCategoryModalOpen(true);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    if (!categoryForm.name.trim()) {
      setError("Category name is required.");
      return;
    }

    setSaving(true);
    try {
      const url = editingCategoryId
        ? `/api/admin/gallery/categories/${editingCategoryId}`
        : "/api/admin/gallery/categories";
      const method = editingCategoryId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(categoryForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save category");
      setCategoryModalOpen(false);
      setSuccessMsg(editingCategoryId ? "Category updated." : "Category created.");
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save category");
    } finally {
      setSaving(false);
    }
  };

  const toggleCategoryActive = async (cat: GalleryCategoryItem) => {
    try {
      const res = await fetch(`/api/admin/gallery/categories/${cat.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !cat.isActive }),
      });
      if (!res.ok) throw new Error("Failed to update category status");
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update category");
    }
  };

  const moveCategory = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= categories.length) return;
    const current = categories[index];
    const swapWith = categories[targetIndex];
    try {
      await Promise.all([
        fetch(`/api/admin/gallery/categories/${current.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ displayOrder: swapWith.displayOrder }),
        }),
        fetch(`/api/admin/gallery/categories/${swapWith.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ displayOrder: current.displayOrder }),
        }),
      ]);
      await loadData();
    } catch {
      setError("Failed to reorder categories.");
    }
  };

  const handleDeleteCategory = async () => {
    if (!deleteCategoryTarget) return;
    try {
      const res = await fetch(
        `/api/admin/gallery/categories/${deleteCategoryTarget.id}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Failed to delete category");
      setDeleteCategoryTarget(null);
      setSuccessMsg("Category deleted. Associated image files were preserved.");
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete category");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#172B46]">
            Interactive Gallery
          </h1>
          <p className="text-sm text-[#172B46]/70 mt-1">
            Upload photography directly from your computer or Media Library and manage gallery categories.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCreateCategory}
            className="inline-flex items-center gap-2 border border-[#172B46] bg-[#FFFFFF] hover:bg-[#F7F5F0] text-[#172B46] px-4 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <FolderPlus className="w-4 h-4" />
            Add Category
          </button>
          <button
            type="button"
            onClick={openCreateImage}
            className="inline-flex items-center gap-2 bg-[#172B46] hover:bg-[#1E3A5F] text-[#FFFFFF] px-4 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Image
          </button>
        </div>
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

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E5DFD5]">
        <button
          type="button"
          onClick={() => setActiveTab("images")}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
            activeTab === "images"
              ? "border-[#B08D57] text-[#172B46]"
              : "border-transparent text-[#172B46]/60 hover:text-[#172B46]"
          }`}
        >
          Gallery Images ({images.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("categories")}
          className={`px-4 py-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
            activeTab === "categories"
              ? "border-[#B08D57] text-[#172B46]"
              : "border-transparent text-[#172B46]/60 hover:text-[#172B46]"
          }`}
        >
          Categories ({categories.length})
        </button>
      </div>

      {loading ? (
        <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-12 text-center">
          <Loader2 className="w-6 h-6 animate-spin text-[#B08D57] mx-auto" />
        </div>
      ) : activeTab === "images" ? (
        <div className="space-y-4">
          {/* Filters */}
          <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-1.5 text-xs font-medium border border-[#E5DFD5] rounded-sm bg-[#FFFFFF] text-[#172B46]"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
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

          {filteredImages.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm p-12 text-center space-y-3">
              <Images className="w-8 h-8 text-[#B08D57]/60 mx-auto" />
              <p className="text-base font-medium text-[#172B46]">
                No gallery images found
              </p>
              <p className="text-sm text-[#172B46]/65">
                Click &ldquo;Add Image&rdquo; to upload an image directly from your computer or choose from the Media Library.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredImages.map((img) => (
                <div
                  key={img.id}
                  className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/3] bg-[#F7F5F0]">
                      <img
                        src={img.imageUrl}
                        alt={img.altText || img.title || "Gallery image"}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                        <span
                          className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-sm ${
                            img.isPublished
                              ? "bg-emerald-600 text-[#FFFFFF]"
                              : "bg-amber-600 text-[#FFFFFF]"
                          }`}
                        >
                          {img.isPublished ? "Published" : "Draft"}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 space-y-2">
                      <h3 className="text-sm font-semibold text-[#172B46] truncate">
                        {img.title || "Untitled Image"}
                      </h3>
                      {img.categories.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {img.categories.map((cat) => (
                            <span
                              key={cat.id}
                              className="px-2 py-0.5 bg-[#F7F5F0] border border-[#E5DFD5] text-[10px] font-semibold text-[#172B46]/80 rounded-sm"
                            >
                              {cat.name}
                            </span>
                          ))}
                        </div>
                      )}
                      <p className="text-xs text-[#172B46]/60">
                        Order: {img.displayOrder} {img.isFeatured ? "• Featured" : ""}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-3 border-t border-[#E5DFD5]/70 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => toggleImagePublish(img)}
                      className="px-2.5 py-1 text-xs font-medium border border-[#E5DFD5] rounded-sm hover:border-[#172B46] text-[#172B46] cursor-pointer"
                    >
                      {img.isPublished ? "Unpublish" : "Publish"}
                    </button>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditImage(img)}
                        className="p-1.5 text-[#172B46]/70 hover:text-[#B08D57] cursor-pointer"
                        title="Edit"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteImageTarget(img)}
                        className="p-1.5 text-red-600/80 hover:text-red-700 cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Categories Tab */
        <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm overflow-hidden">
          {categories.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <p className="text-base font-medium text-[#172B46]">
                No gallery categories yet
              </p>
              <p className="text-sm text-[#172B46]/65">
                Create categories such as Our Office, Team &amp; Leadership, or Events &amp; Conferences.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E5DFD5]">
              {categories.map((cat, idx) => (
                <div
                  key={cat.id}
                  className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-sm font-semibold text-[#172B46]">
                        {cat.name}
                      </h3>
                      <span className="text-xs text-[#172B46]/50">
                        /{cat.slug}
                      </span>
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-sm ${
                          cat.isActive
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {cat.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                    {cat.description && (
                      <p className="text-xs text-[#172B46]/70 mt-1">
                        {cat.description}
                      </p>
                    )}
                    <p className="text-xs text-[#172B46]/55 mt-1">
                      Order: {cat.displayOrder} • Images: {cat._count?.images ?? 0}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => moveCategory(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 text-[#172B46]/70 hover:text-[#172B46] disabled:opacity-30 cursor-pointer"
                      title="Move Up"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveCategory(idx, 1)}
                      disabled={idx === categories.length - 1}
                      className="p-1.5 text-[#172B46]/70 hover:text-[#172B46] disabled:opacity-30 cursor-pointer"
                      title="Move Down"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCategoryActive(cat)}
                      className="px-2.5 py-1 text-xs font-medium border border-[#E5DFD5] rounded-sm hover:border-[#172B46] text-[#172B46] cursor-pointer"
                    >
                      {cat.isActive ? "Deactivate" : "Activate"}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditCategory(cat)}
                      className="p-1.5 text-[#172B46]/70 hover:text-[#B08D57] cursor-pointer"
                      title="Edit Category"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteCategoryTarget(cat)}
                      className="p-1.5 text-red-600/80 hover:text-red-700 cursor-pointer"
                      title="Delete Category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Image Modal with Direct Local Computer Upload */}
      {imageModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm max-w-2xl w-full p-6 space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-[#E5DFD5] pb-3">
              <h2 className="text-lg font-semibold text-[#172B46]">
                {editingImageId ? "Edit Gallery Image" : "Add Gallery Image"}
              </h2>
              <button
                type="button"
                onClick={() => setImageModalOpen(false)}
                className="text-[#172B46]/60 hover:text-[#172B46] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveImage} className="space-y-4">
              {/* Hidden native file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileInputChange}
                className="hidden"
              />

              {/* Image Upload & Preview Area */}
              <div className="space-y-2.5">
                <label className="block text-xs font-semibold text-[#172B46]">
                  Image *
                </label>

                {imageForm.imageUrl ? (
                  <div className="border border-[#E5DFD5] rounded-sm p-3 bg-[#F7F5F0]/50 space-y-3">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-[#FFFFFF] border border-[#E5DFD5]">
                      <img
                        src={imageForm.imageUrl}
                        alt={imageForm.altText || "Selected gallery preview"}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] text-[#172B46]/65 truncate max-w-xs">
                        {imageForm.imageUrl}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={uploading}
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#172B46] hover:bg-[#1E3A5F] text-[#FFFFFF] rounded-sm text-xs font-semibold cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          Replace Image
                        </button>
                        <button
                          type="button"
                          onClick={() => setMediaOpen(true)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5DFD5] bg-[#FFFFFF] hover:border-[#B08D57] text-[#172B46] rounded-sm text-xs font-semibold cursor-pointer"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          Library
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setImageForm((prev) => ({ ...prev, imageUrl: "" }));
                            setUploadFeedback(null);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-red-200 text-red-700 hover:bg-red-50 rounded-sm text-xs font-semibold cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-sm p-6 text-center transition-colors ${
                      isDragging
                        ? "border-[#B08D57] bg-[#F7F5F0]"
                        : "border-[#E5DFD5] bg-[#F7F5F0]/40"
                    }`}
                  >
                    <Upload className="w-7 h-7 text-[#B08D57] mx-auto mb-2.5" />
                    <p className="text-sm font-semibold text-[#172B46]">
                      Drag and drop an image here, or upload from your computer
                    </p>
                    <p className="text-xs text-[#172B46]/65 mt-1">
                      Supports JPG, PNG, and WebP up to 5 MB.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                      <button
                        type="button"
                        disabled={uploading}
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-2 bg-[#172B46] hover:bg-[#1E3A5F] text-[#FFFFFF] px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-60"
                      >
                        <Upload className="w-4 h-4" />
                        Upload from Computer
                      </button>
                      <button
                        type="button"
                        disabled={uploading}
                        onClick={() => setMediaOpen(true)}
                        className="inline-flex items-center gap-2 border border-[#E5DFD5] bg-[#FFFFFF] hover:border-[#B08D57] text-[#172B46] px-4 py-2 rounded-sm text-xs font-semibold cursor-pointer"
                      >
                        <ImageIcon className="w-4 h-4" />
                        Choose from Media Library
                      </button>
                    </div>
                  </div>
                )}

                {/* Upload progress indicator */}
                {uploading && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#172B46]">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#B08D57]" />
                        Uploading image...
                      </span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#E5DFD5] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#B08D57] transition-all duration-150"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Upload feedback */}
                {uploadFeedback && (
                  <div
                    className={`px-3 py-2 rounded-sm text-xs font-medium ${
                      uploadFeedback.type === "success"
                        ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
                        : "bg-red-50 border border-red-200 text-red-800"
                    }`}
                  >
                    {uploadFeedback.message}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Title (optional)
                  </label>
                  <input
                    type="text"
                    value={imageForm.title}
                    onChange={(e) =>
                      setImageForm({ ...imageForm, title: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Alt Text (recommended)
                  </label>
                  <input
                    type="text"
                    value={imageForm.altText}
                    onChange={(e) =>
                      setImageForm({ ...imageForm, altText: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B46] mb-1">
                  Description / Caption (optional)
                </label>
                <textarea
                  rows={3}
                  value={imageForm.description}
                  onChange={(e) =>
                    setImageForm({ ...imageForm, description: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B46] mb-2">
                  Categories
                </label>
                {categories.length === 0 ? (
                  <p className="text-xs text-[#172B46]/60">
                    No categories created yet. You can add categories from the Categories tab.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-3">
                    {categories.map((cat) => {
                      const checked = imageForm.categoryIds.includes(cat.id);
                      return (
                        <label
                          key={cat.id}
                          className="inline-flex items-center gap-2 text-xs font-medium text-[#172B46] cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              setImageForm((prev) => ({
                                ...prev,
                                categoryIds: e.target.checked
                                  ? [...prev.categoryIds, cat.id]
                                  : prev.categoryIds.filter((id) => id !== cat.id),
                              }));
                            }}
                          />
                          {cat.name}
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center pt-2">
                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={imageForm.displayOrder}
                    onChange={(e) =>
                      setImageForm({
                        ...imageForm,
                        displayOrder: Number.parseInt(e.target.value || "0", 10) || 0,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm"
                  />
                </div>
                <label className="inline-flex items-center gap-2 text-sm text-[#172B46] cursor-pointer pt-4">
                  <input
                    type="checkbox"
                    checked={imageForm.isPublished}
                    onChange={(e) =>
                      setImageForm({ ...imageForm, isPublished: e.target.checked })
                    }
                  />
                  Published
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-[#172B46] cursor-pointer pt-4">
                  <input
                    type="checkbox"
                    checked={imageForm.isFeatured}
                    onChange={(e) =>
                      setImageForm({ ...imageForm, isFeatured: e.target.checked })
                    }
                  />
                  Featured
                </label>
              </div>

              <div className="flex justify-end gap-2.5 pt-4 border-t border-[#E5DFD5]">
                <button
                  type="button"
                  onClick={() => setImageModalOpen(false)}
                  className="px-4 py-2 border border-[#E5DFD5] rounded-sm text-xs font-semibold text-[#172B46] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="inline-flex items-center gap-2 bg-[#172B46] hover:bg-[#1E3A5F] text-[#FFFFFF] px-5 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider cursor-pointer disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Check className="w-4 h-4" />
                  )}
                  Save Image
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Modal */}
      {categoryModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E5DFD5] pb-3">
              <h2 className="text-lg font-semibold text-[#172B46]">
                {editingCategoryId ? "Edit Category" : "Add Category"}
              </h2>
              <button
                type="button"
                onClick={() => setCategoryModalOpen(false)}
                className="text-[#172B46]/60 hover:text-[#172B46] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#172B46] mb-1">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={categoryForm.name}
                  onChange={(e) =>
                    setCategoryForm({ ...categoryForm, name: e.target.value })
                  }
                  placeholder="e.g. Our Office"
                  className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B46] mb-1">
                  Slug (auto-generated if blank)
                </label>
                <input
                  type="text"
                  value={categoryForm.slug}
                  onChange={(e) =>
                    setCategoryForm({ ...categoryForm, slug: e.target.value })
                  }
                  placeholder="our-office"
                  className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#172B46] mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={categoryForm.description}
                  onChange={(e) =>
                    setCategoryForm({ ...categoryForm, description: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-xs font-semibold text-[#172B46] mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={categoryForm.displayOrder}
                    onChange={(e) =>
                      setCategoryForm({
                        ...categoryForm,
                        displayOrder: Number.parseInt(e.target.value || "0", 10) || 0,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E5DFD5] rounded-sm"
                  />
                </div>
                <label className="inline-flex items-center gap-2 text-sm text-[#172B46] cursor-pointer pt-4">
                  <input
                    type="checkbox"
                    checked={categoryForm.isActive}
                    onChange={(e) =>
                      setCategoryForm({ ...categoryForm, isActive: e.target.checked })
                    }
                  />
                  Active
                </label>
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-[#E5DFD5]">
                <button
                  type="button"
                  onClick={() => setCategoryModalOpen(false)}
                  className="px-4 py-2 border border-[#E5DFD5] rounded-sm text-xs font-semibold text-[#172B46] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 bg-[#172B46] hover:bg-[#1E3A5F] text-[#FFFFFF] px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Image Confirmation */}
      {deleteImageTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-semibold text-[#172B46]">
              Delete Gallery Image?
            </h3>
            <p className="text-sm text-[#172B46]/75">
              Remove <strong>{deleteImageTarget.title || "this image"}</strong> from the gallery? The underlying Media Library file will remain intact.
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeleteImageTarget(null)}
                className="px-4 py-2 border border-[#E5DFD5] rounded-sm text-xs font-semibold text-[#172B46] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteImage}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-[#FFFFFF] rounded-sm text-xs font-semibold cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Category Confirmation (checks associated image count) */}
      {deleteCategoryTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] border border-[#E5DFD5] rounded-sm max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-semibold text-[#172B46]">
              Delete Category?
            </h3>
            {(deleteCategoryTarget._count?.images ?? 0) > 0 ? (
              <div className="bg-amber-50 border border-amber-200 text-amber-900 px-3.5 py-2.5 rounded-sm text-xs leading-relaxed">
                This category is currently assigned to{" "}
                <strong>{deleteCategoryTarget._count?.images}</strong> gallery image(s).
                Deleting the category will remove this category tag from those images without deleting their image files.
              </div>
            ) : null}
            <p className="text-sm text-[#172B46]/75">
              Are you sure you want to delete category{" "}
              <strong>{deleteCategoryTarget.name}</strong>?
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeleteCategoryTarget(null)}
                className="px-4 py-2 border border-[#E5DFD5] rounded-sm text-xs font-semibold text-[#172B46] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteCategory}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-[#FFFFFF] rounded-sm text-xs font-semibold cursor-pointer"
              >
                Delete Category
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Media Picker */}
      <MediaPickerModal
        isOpen={mediaOpen}
        onClose={() => setMediaOpen(false)}
        onSelect={(media) => {
          setImageForm((prev) => ({
            ...prev,
            imageUrl: media.url,
            altText: prev.altText || media.altText || "",
          }));
          setUploadFeedback({
            type: "success",
            message: "Image selected from Media Library.",
          });
          setMediaOpen(false);
        }}
        title="Select Gallery Image"
      />
    </div>
  );
}

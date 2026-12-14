"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  ManagedArticle,
  saveAdminArticle,
  deleteAdminArticle,
  slugifyArticleId,
} from "@/src/lib/chambersData";
import { ConfirmModal } from "@/src/components/admin/ConfirmModal";
import { toast } from "sonner";
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  ExternalLink,
  X,
  Save,
  BookOpen,
  ImagePlus,
  Link2,
  Upload,
} from "lucide-react";

interface ArticlesTabProps {
  articles: ManagedArticle[];
  onRefresh: () => Promise<void>;
}

const PRESET_CATEGORIES = [
  "Civil Law",
  "Criminal Law",
  "Commercial & Banking",
  "Taxation Law",
  "Cyber Crime",
  "Administrative Law",
  "Family Law",
  "Tribunals & MVC",
  "Consumer Law",
  "Document Verification",
];

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Unable to read the selected image file."));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Invalid or unsupported image file."));
      img.onload = () => {
        const maxWidth = 1200;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetWidth = Math.round(img.width * scale);
        const targetHeight = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas image processing unavailable."));
          return;
        }
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        let quality = 0.84;
        let dataUrl = canvas.toDataURL("image/jpeg", quality);
        // Keep base64 compact for fast real-time delivery (< 450 KB)
        while (dataUrl.length > 450_000 && quality > 0.45) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL("image/jpeg", quality);
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

function createBlankArticle(): ManagedArticle {
  const monthYear = new Date().toLocaleDateString("en-IN", {
    month: "short",
    year: "numeric",
  });

  return {
    id: "",
    title: "",
    category: "Civil Law",
    readTime: "5 min read",
    date: monthYear,
    imageUrl: "",
    summary: "",
    keyPoints: [""],
    published: true,
  };
}

export const ArticlesTab: React.FC<ArticlesTabProps> = ({
  articles,
  onRefresh,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [editing, setEditing] = useState<ManagedArticle | null>(null);
  const [imageMode, setImageMode] = useState<"upload" | "link">("upload");
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [isNew, setIsNew] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ManagedArticle | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q)
    );
  }, [articles, searchQuery]);

  const openNew = () => {
    setIsNew(true);
    setImageMode("upload");
    setEditing(createBlankArticle());
  };

  const openEdit = (article: ManagedArticle) => {
    setIsNew(false);
    setImageMode(
      article.imageUrl && !article.imageUrl.startsWith("data:") ? "link" : "upload"
    );
    setEditing({
      ...article,
      imageUrl: article.imageUrl || "",
      keyPoints: article.keyPoints.length > 0 ? article.keyPoints : [""],
    });
  };

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file (JPG, PNG, or WebP).");
      return;
    }

    setIsProcessingImage(true);
    try {
      const compressed = await compressImageToDataUrl(file);
      setEditing({ ...editing, imageUrl: compressed });
      toast.success("Article image uploaded and optimized");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to process image");
    } finally {
      setIsProcessingImage(false);
      e.target.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.title.trim() || !editing.summary.trim()) {
      toast.error("Article Title and Summary are required.");
      return;
    }

    setIsSaving(true);
    try {
      const payload: ManagedArticle = {
        ...editing,
        id: editing.id.trim() || slugifyArticleId(editing.title),
      };
      await saveAdminArticle(payload);
      toast.success("Legal article published live");
      setEditing(null);
      await onRefresh();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to publish article");
    } finally {
      setIsSaving(false);
    }
  };

  const executeDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteAdminArticle(deleteTarget.id);
      toast.success("Article deleted");
      setDeleteTarget(null);
      await onRefresh();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to delete article");
    } finally {
      setIsDeleting(false);
    }
  };

  const addKeyPoint = () => {
    if (!editing) return;
    setEditing({ ...editing, keyPoints: [...editing.keyPoints, ""] });
  };

  const updateKeyPoint = (idx: number, val: string) => {
    if (!editing) return;
    const next = [...editing.keyPoints];
    next[idx] = val;
    setEditing({ ...editing, keyPoints: next });
  };

  const removeKeyPoint = (idx: number) => {
    if (!editing) return;
    setEditing({
      ...editing,
      keyPoints: editing.keyPoints.filter((_, i) => i !== idx),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="bg-white p-4 sm:p-6 rounded-lg border border-neutral-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif-heading text-2xl font-bold text-neutral-950">
              Legal Articles &amp; Briefings Publisher
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
              Publish, edit, or manage articles displayed live on{" "}
              <Link href="/articles" target="_blank" className="text-[#B08D57] underline font-medium">
                /articles
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={openNew}
              className="px-4 py-2.5 rounded bg-black hover:bg-neutral-900 text-white border border-[#B08D57] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4 text-[#B08D57]" />
              <span>Publish New Article</span>
            </button>
          </div>
        </div>

        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter articles by title or category..."
            className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
          />
        </div>
      </div>

      {/* Articles List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-lg border border-neutral-200 p-10 text-center">
          <BookOpen className="w-10 h-10 text-neutral-300 mx-auto mb-3" />
          <h3 className="font-serif-heading text-xl font-bold text-neutral-900">
            No Published Articles Yet
          </h3>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-md mx-auto">
            Click &ldquo;Publish New Article&rdquo; to author and publish a live legal briefing to /articles.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
          {filtered.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-lg border border-neutral-200 border-t-2 border-t-[#B08D57] p-5 flex flex-col justify-between gap-4 hover:shadow-md transition-all"
            >
              <div className="space-y-2">
                {article.imageUrl && (
                  <div className="w-full h-36 rounded overflow-hidden border border-neutral-200 mb-2 bg-neutral-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded bg-neutral-100 border border-[#B08D57]/30 font-semibold text-neutral-800">
                    {article.category}
                  </span>
                  <span className="text-neutral-500">
                    {article.date} &bull; {article.readTime}
                  </span>
                </div>

                <h3 className="font-serif-heading text-lg font-bold text-neutral-950 leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs text-neutral-600 line-clamp-3 leading-relaxed">
                  {article.summary}
                </p>

                <span className="text-[11px] font-medium text-neutral-500 block">
                  {article.keyPoints.length} key points &bull;{" "}
                  {article.published === false ? "Draft (Hidden)" : "Published Live"}
                </span>
              </div>

              <div className="pt-3 border-t border-neutral-200 flex items-center justify-between gap-2">
                <Link
                  href="/articles"
                  target="_blank"
                  className="text-xs text-[#B08D57] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>View Page</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openEdit(article)}
                    className="px-3 py-1.5 rounded bg-neutral-100 hover:bg-black hover:text-white text-neutral-900 text-xs font-semibold border border-neutral-300 inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => setDeleteTarget(article)}
                    className="p-1.5 rounded text-neutral-400 hover:text-red-600 hover:bg-red-50 border border-neutral-200"
                    title="Delete article"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Article Composer Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-lg border border-[#B08D57]/60 max-w-2xl w-full max-h-[92dvh] overflow-y-auto shadow-2xl"
          >
            <div className="bg-black text-white px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 sticky top-0 z-10 border-b border-neutral-800">
              <div className="min-w-0">
                <span className="text-[11px] uppercase tracking-widest text-[#B08D57] font-semibold block">
                  {isNew ? "Create New Briefing" : "Edit Published Article"}
                </span>
                <h3 className="font-serif-heading text-lg sm:text-xl font-bold truncate">
                  Legal Article Composer
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-5 text-sm">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Article Headline *
                </label>
                <input
                  required
                  value={editing.title}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    setEditing({
                      ...editing,
                      title: nextTitle,
                      id: isNew ? slugifyArticleId(nextTitle) : editing.id,
                    });
                  }}
                  placeholder="e.g. Supreme Court Guidelines on Cheque Bounce Compounding"
                  className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Category
                  </label>
                  <input
                    list="article-category-presets"
                    value={editing.category}
                    onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                  />
                  <datalist id="article-category-presets">
                    {PRESET_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Document Slug / ID
                  </label>
                  <input
                    value={editing.id}
                    disabled={!isNew}
                    onChange={(e) => setEditing({ ...editing, id: e.target.value })}
                    placeholder="auto-generated-from-title"
                    className="w-full px-3.5 py-2.5 bg-neutral-100 border border-neutral-300 rounded text-xs font-mono disabled:opacity-70"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Read Time
                  </label>
                  <input
                    value={editing.readTime}
                    onChange={(e) => setEditing({ ...editing, readTime: e.target.value })}
                    placeholder="5 min read"
                    className="w-full px-3 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Display Date
                  </label>
                  <input
                    value={editing.date}
                    onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                    placeholder="Dec 2026"
                    className="w-full px-3 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm"
                  />
                </div>

                <label className="inline-flex items-center gap-2 py-2.5 px-3 bg-neutral-50 border border-neutral-300 rounded text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editing.published !== false}
                    onChange={(e) =>
                      setEditing({ ...editing, published: e.target.checked })
                    }
                    className="accent-black"
                  />
                  <span>Published on Website</span>
                </label>
              </div>

              {/* Featured Article Image: Upload File OR Paste Link */}
              <div className="bg-neutral-50 p-4 rounded border border-neutral-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-800 flex items-center gap-1.5">
                    <ImagePlus className="w-4 h-4 text-[#B08D57]" />
                    <span>Featured Article Image (Optional)</span>
                  </span>

                  <div className="inline-flex rounded border border-neutral-300 bg-white p-0.5">
                    <button
                      type="button"
                      onClick={() => setImageMode("upload")}
                      className={`px-2.5 py-1 rounded text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${
                        imageMode === "upload"
                          ? "bg-black text-white"
                          : "text-neutral-600 hover:text-black"
                      }`}
                    >
                      <Upload className="w-3 h-3" />
                      <span>Upload File</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageMode("link")}
                      className={`px-2.5 py-1 rounded text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${
                        imageMode === "link"
                          ? "bg-black text-white"
                          : "text-neutral-600 hover:text-black"
                      }`}
                    >
                      <Link2 className="w-3 h-3" />
                      <span>Image Link</span>
                    </button>
                  </div>
                </div>

                {imageMode === "upload" ? (
                  <label className="flex flex-col items-center justify-center gap-1.5 px-4 py-4 bg-white border border-dashed border-neutral-300 hover:border-[#B08D57] rounded cursor-pointer transition-colors text-center">
                    <Upload className="w-5 h-5 text-[#B08D57]" />
                    <span className="text-xs font-semibold text-neutral-800">
                      {isProcessingImage
                        ? "Optimizing image..."
                        : "Click to upload image from device (JPG, PNG, WebP)"}
                    </span>
                    <span className="text-[11px] text-neutral-500">
                      Automatically resized &amp; compressed for fast loading
                    </span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/avif"
                      onChange={handleImageFileUpload}
                      disabled={isProcessingImage}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <div>
                    <input
                      type="url"
                      value={editing.imageUrl?.startsWith("data:") ? "" : editing.imageUrl || ""}
                      onChange={(e) => setEditing({ ...editing, imageUrl: e.target.value })}
                      placeholder="https://example.com/legal-briefing-cover.jpg"
                      className="w-full px-3.5 py-2.5 bg-white border border-neutral-300 rounded text-xs focus:outline-none focus:border-black"
                    />
                    <span className="text-[11px] text-neutral-500 mt-1 block">
                      Paste a direct HTTPS image URL
                    </span>
                  </div>
                )}

                {editing.imageUrl && (
                  <div className="relative rounded overflow-hidden border border-neutral-300 bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={editing.imageUrl}
                      alt="Article cover preview"
                      className="w-full max-h-48 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setEditing({ ...editing, imageUrl: "" })}
                      className="absolute top-2 right-2 px-2.5 py-1 rounded bg-black/80 hover:bg-black text-white text-[11px] font-semibold inline-flex items-center gap-1"
                    >
                      <X className="w-3 h-3" />
                      <span>Remove</span>
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Briefing Summary *
                </label>
                <textarea
                  required
                  rows={4}
                  value={editing.summary}
                  onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                  placeholder="Write clear statutory analysis, procedural steps, and practical guidance..."
                  className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded text-sm focus:outline-none focus:border-black"
                />
              </div>

              <div className="bg-neutral-50 p-4 rounded border border-neutral-200 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                    Key Legal Highlights / Checklist
                  </span>
                  <button
                    type="button"
                    onClick={addKeyPoint}
                    className="text-xs font-semibold text-[#B08D57] hover:underline"
                  >
                    + Add Point
                  </button>
                </div>
                {editing.keyPoints.map((pt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      value={pt}
                      onChange={(e) => updateKeyPoint(idx, e.target.value)}
                      placeholder="Key legal takeaway or statutory section..."
                      className="flex-1 px-3 py-2 bg-white border border-neutral-300 rounded text-xs focus:outline-none focus:border-black"
                    />
                    <button
                      type="button"
                      onClick={() => removeKeyPoint(idx)}
                      className="p-1.5 text-neutral-400 hover:text-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-neutral-200 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="w-full sm:w-auto px-4 py-2.5 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-semibold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full sm:w-auto px-5 py-2.5 rounded bg-black hover:bg-neutral-900 text-white border border-[#B08D57] text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4 text-[#B08D57]" />
                  <span>{isSaving ? "Publishing..." : "Publish Article"}</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        variant="danger"
        title="Delete Legal Briefing"
        description={
          deleteTarget
            ? `Permanently delete the article "${deleteTarget.title}"? It will be removed from /articles immediately.`
            : ""
        }
        confirmLabel="Delete Article"
        isLoading={isDeleting}
        onConfirm={executeDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

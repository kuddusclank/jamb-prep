"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Eye, Edit3, Pin, Sparkles, HelpCircle, AlertCircle } from "lucide-react";
import { StudyContentRenderer } from "@/components/study/study-content-renderer";

interface BlogEditorFormProps {
  initialData?: {
    id?: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    category: "news" | "solution" | "tips" | "guide";
    status: "draft" | "published" | "archived";
    isPinned: boolean;
    featuredImage?: string | null;
  };
  isEdit?: boolean;
}

export function BlogEditorForm({ initialData, isEdit = false }: BlogEditorFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [excerpt, setExcerpt] = useState(initialData?.excerpt || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [category, setCategory] = useState<"news" | "solution" | "tips" | "guide">(
    initialData?.category || "news"
  );
  const [status, setStatus] = useState<"draft" | "published" | "archived">(
    initialData?.status || "draft"
  );
  const [isPinned, setIsPinned] = useState(initialData?.isPinned || false);
  const [featuredImage, setFeaturedImage] = useState(initialData?.featuredImage || "");
  const [activeTab, setActiveTab] = useState<"write" | "preview">("write");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!isEdit && !slug) {
      const generated = val
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
      setSlug(generated);
    }
  };

  const insertSnippet = (prefix: string, suffix: string = "") => {
    setContent((prev) => prev + prefix + suffix);
  };

  const handleSave = async (publishNow = false) => {
    if (!title.trim() || !excerpt.trim() || !content.trim()) {
      setError("Please fill in the title, excerpt, and content.");
      return;
    }

    setSaving(true);
    setError(null);

    const targetStatus = publishNow ? "published" : status;

    const payload = {
      title,
      slug: slug || undefined,
      excerpt,
      content,
      category,
      status: targetStatus,
      isPinned,
      featuredImage: featuredImage.trim() || null,
    };

    try {
      const url = isEdit ? `/api/admin/blog/${initialData?.id}` : "/api/admin/blog";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Failed to save article.");

      router.push("/admin/blog");
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save article.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl p-6 sm:p-10 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-200/60 pb-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/blog"
            className="rounded-xl border border-zinc-200/60 bg-white p-2 text-zinc-500 hover:bg-zinc-50 transition"
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-[#092E28]">
              {isEdit ? "Edit Article" : "Write New Article"}
            </h1>
            <p className="text-xs text-zinc-400">
              {isEdit ? `Updating: ${slug}` : "Draft a timely update, study hack, or question breakdown"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void handleSave(false)}
            disabled={saving}
            className="rounded-xl border border-zinc-200/60 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 disabled:opacity-50 shadow-xs"
          >
            {saving ? "Saving..." : status === "published" ? "Save Changes" : "Save as Draft"}
          </button>
          {status !== "published" && (
            <button
              type="button"
              onClick={() => void handleSave(true)}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#116149] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#0e523e] transition disabled:opacity-50"
            >
              <Save size={14} /> Publish Live
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200/60 bg-red-50/70 p-4 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      {/* Main Grid: Form Left, Settings Right */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Editor Area (2 Columns) */}
        <div className="space-y-4 lg:col-span-2">
          {/* Title */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Headline Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g. JAMB 2026 Registration Guide: Important Dates & Steps"
              className="w-full rounded-xl border border-zinc-200/60 bg-white px-4 py-2.5 text-base font-semibold text-zinc-900 placeholder:text-zinc-300 focus:border-emerald-700 focus:outline-none shadow-xs"
            />
          </div>

          {/* Excerpt */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Short Summary / Meta Excerpt * (150–160 chars recommended for Google SERP)
            </label>
            <textarea
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="A concise overview that shows on the blog listing and Google search snippet..."
              className="w-full rounded-xl border border-zinc-200/60 bg-white p-3 text-xs leading-relaxed text-zinc-700 placeholder:text-zinc-300 focus:border-emerald-700 focus:outline-none shadow-xs"
            />
          </div>

          {/* Content Editor with Write / Preview Tabs */}
          <div className="rounded-2xl border border-zinc-200/60 bg-white shadow-xs overflow-hidden">
            <div className="flex items-center justify-between border-b border-zinc-100 bg-zinc-50/75 px-4 py-2">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setActiveTab("write")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                    activeTab === "write"
                      ? "bg-white text-[#116149] shadow-xs border border-zinc-200/60"
                      : "text-zinc-500 hover:text-zinc-800"
                  }`}
                >
                  <Edit3 size={13} /> Write
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("preview")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition ${
                    activeTab === "preview"
                      ? "bg-white text-[#116149] shadow-xs border border-zinc-200/60"
                      : "text-zinc-500 hover:text-zinc-800"
                  }`}
                >
                  <Eye size={13} /> Preview
                </button>
              </div>

              {activeTab === "write" && (
                <div className="flex flex-wrap items-center gap-1 text-[11px] text-zinc-500">
                  <button
                    type="button"
                    onClick={() => insertSnippet("## ")}
                    className="rounded px-2 py-0.5 hover:bg-zinc-200 font-mono"
                    title="Insert Heading"
                  >
                    H2
                  </button>
                  <button
                    type="button"
                    onClick={() => insertSnippet("**bold**")}
                    className="rounded px-2 py-0.5 hover:bg-zinc-200 font-mono"
                  >
                    B
                  </button>
                  <button
                    type="button"
                    onClick={() => insertSnippet("$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$")}
                    className="rounded px-2 py-0.5 hover:bg-zinc-200 font-mono text-emerald-800"
                    title="Insert KaTeX Formula"
                  >
                    $f(x)$
                  </button>
                  <button
                    type="button"
                    onClick={() => insertSnippet("\n> [!NOTE]\n> Insert high-yield JAMB trap alert here.\n")}
                    className="rounded px-2 py-0.5 hover:bg-zinc-200 font-mono"
                    title="Insert Callout Alert"
                  >
                    Alert
                  </button>
                </div>
              )}
            </div>

            {activeTab === "write" ? (
              <textarea
                rows={16}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write article in Markdown. Supports LaTeX math like $x^2 + y^2 = r^2$ or block math $$E = mc^2$$..."
                className="w-full resize-y p-4 text-xs font-mono leading-relaxed text-zinc-800 placeholder:text-zinc-300 focus:outline-none"
              />
            ) : (
              <div className="p-6 prose prose-zinc max-w-none text-xs leading-relaxed space-y-3 min-h-[300px]">
                {content.trim() ? (
                  <StudyContentRenderer content={content} />
                ) : (
                  <p className="text-zinc-400 italic">No content written yet. Switch to Write tab to add text.</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Settings (1 Column) */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-zinc-200/60 bg-white p-5 shadow-xs space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Publication Settings
            </h3>

            {/* Category */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-zinc-700">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full rounded-xl border border-zinc-200/60 bg-white p-2.5 text-xs font-medium text-zinc-800 focus:border-emerald-700 focus:outline-none shadow-xs"
              >
                <option value="news">JAMB News & Policy</option>
                <option value="solution">Question Breakdown</option>
                <option value="tips">Exam Hacks & Methods</option>
                <option value="guide">University & Cut-Off Guide</option>
              </select>
            </div>

            {/* Status */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-zinc-700">Publication Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full rounded-xl border border-zinc-200/60 bg-white p-2.5 text-xs font-medium text-zinc-800 focus:border-emerald-700 focus:outline-none shadow-xs"
              >
                <option value="draft">Draft (Private)</option>
                <option value="published">Published (Live & Indexable)</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            {/* Pinned Announcement Toggle */}
            <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-3 space-y-1.5">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPinned}
                  onChange={(e) => setIsPinned(e.target.checked)}
                  className="rounded text-emerald-700 focus:ring-emerald-700"
                />
                <span className="text-xs font-bold text-[#092E28] flex items-center gap-1">
                  <Pin size={12} className="text-emerald-700" /> Pin to Student Dashboard
                </span>
              </label>
              <p className="text-[11px] text-zinc-500 leading-normal pl-5">
                Displays a dismissible announcement card at the top of active student dashboards.
              </p>
            </div>

            {/* Slug */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-zinc-700">URL Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="my-post-url-slug"
                className="w-full rounded-xl border border-zinc-200/60 bg-white p-2.5 text-xs font-mono text-zinc-700 focus:border-emerald-700 focus:outline-none shadow-xs"
              />
              <p className="text-[10px] text-zinc-400">Canonical: /blog/{slug || "slug"}/</p>
            </div>

            {/* Featured Image */}
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-zinc-700">Featured Image URL (Optional)</label>
              <input
                type="text"
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
                placeholder="https://jambprep.lecterniq.com/og-image.png"
                className="w-full rounded-xl border border-zinc-200/60 bg-white p-2.5 text-xs text-zinc-700 focus:border-emerald-700 focus:outline-none shadow-xs"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

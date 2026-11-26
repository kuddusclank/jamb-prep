"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Newspaper, Pin, Eye, Trash2, Edit, ExternalLink, RefreshCw } from "lucide-react";

interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: "news" | "solution" | "tips" | "guide";
  status: "draft" | "published" | "archived";
  isPinned: boolean;
  readingTimeMinutes: number;
  viewsCount: number;
  publishedAt: string | null;
  createdAt: string;
  authorName: string | null;
  subjectName: string | null;
}

const CATEGORY_LABELS: Record<string, { label: string; badge: string }> = {
  news: { label: "JAMB News", badge: "bg-blue-50/70 text-blue-700 border-blue-200/60" },
  solution: { label: "Question Breakdown", badge: "bg-emerald-50/70 text-emerald-700 border-emerald-200/60" },
  tips: { label: "Exam Hack", badge: "bg-amber-50/70 text-amber-700 border-amber-200/60" },
  guide: { label: "University Guide", badge: "bg-purple-50/70 text-purple-700 border-purple-200/60" },
};

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPostItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/blog");
      const data = (await res.json()) as { error?: string; posts?: BlogPostItem[] };
      if (!res.ok) throw new Error(data.error || "Failed to load articles.");
      setPosts(data.posts || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load articles.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchPosts();
  }, []);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/blog/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error || "Failed to delete.");
      }
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to delete.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredPosts = posts.filter((p) => {
    if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
    if (selectedStatus !== "all" && p.status !== selectedStatus) return false;
    return true;
  });

  const totalPublished = posts.filter((p) => p.status === "published").length;
  const totalDrafts = posts.filter((p) => p.status === "draft").length;
  const totalPinned = posts.filter((p) => p.isPinned && p.status === "published").length;

  return (
    <main className="mx-auto max-w-6xl p-6 sm:p-10 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-[#092E28]">
              Blog & Editorial Articles
            </h1>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
              {posts.length} Total
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Publish JAMB updates, question solutions, exam hacks, and pin student announcements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => void fetchPosts()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/60 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 shadow-xs"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
          </button>
          <Link
            href="/admin/blog/new"
            className="inline-flex items-center gap-2 rounded-xl bg-[#116149] px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#0e523e] transition"
          >
            <Plus size={16} /> New Article
          </Link>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200/60 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Published</span>
            <span className="size-2 rounded-full bg-emerald-500" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-[#092E28]">{totalPublished}</div>
          <p className="mt-1 text-xs text-zinc-500">Live & indexable by search engines</p>
        </div>

        <div className="rounded-2xl border border-zinc-200/60 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Drafts</span>
            <span className="size-2 rounded-full bg-amber-500" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-[#092E28]">{totalDrafts}</div>
          <p className="mt-1 text-xs text-zinc-500">Pending review or edit</p>
        </div>

        <div className="rounded-2xl border border-zinc-200/60 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Pinned to Dashboard</span>
            <Pin size={14} className="text-[#116149]" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-[#092E28]">{totalPinned}</div>
          <p className="mt-1 text-xs text-zinc-500">Active student announcement cards</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-200/60 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          {["all", "news", "solution", "tips", "guide"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? "bg-[#116149] text-white shadow-xs"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 border border-zinc-200/50"
              }`}
            >
              {cat === "all" ? "All Categories" : CATEGORY_LABELS[cat]?.label || cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-zinc-500">Status:</span>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="rounded-lg border border-zinc-200/60 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 shadow-xs"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Articles Table */}
      {error && (
        <div className="rounded-xl border border-red-200/60 bg-red-50/70 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-zinc-200/60 bg-white p-12 text-center text-sm text-zinc-500">
          Loading articles...
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-200 bg-white p-12 text-center space-y-3">
          <div className="mx-auto size-12 rounded-full bg-zinc-100 text-zinc-500 flex items-center justify-center">
            <Newspaper size={24} />
          </div>
          <h3 className="text-base font-semibold text-[#092E28]">No articles found</h3>
          <p className="text-xs text-zinc-500 max-w-sm mx-auto">
            {posts.length === 0
              ? "You haven't created any blog posts yet. Start by writing your first article or announcement."
              : "No articles matched your current filter criteria."}
          </p>
          {posts.length === 0 && (
            <div className="pt-2">
              <Link
                href="/admin/blog/new"
                className="inline-flex items-center gap-2 rounded-xl bg-[#116149] px-4 py-2 text-xs font-semibold text-white"
              >
                <Plus size={14} /> Create First Article
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-zinc-200/60 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-600">
              <thead className="border-b border-zinc-100 bg-zinc-50/75 text-xs font-semibold uppercase text-zinc-400">
                <tr>
                  <th className="px-6 py-3.5">Article</th>
                  <th className="px-4 py-3.5">Category</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Views</th>
                  <th className="px-4 py-3.5">Date</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {filteredPosts.map((post) => {
                  const cat = CATEGORY_LABELS[post.category] || {
                    label: post.category,
                    badge: "bg-zinc-100 text-zinc-700 border-zinc-200/60",
                  };
                  return (
                    <tr key={post.id} className="hover:bg-zinc-50/50 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-start gap-2 max-w-md">
                          {post.isPinned && (
                            <span
                              title="Pinned to student dashboard"
                              className="mt-0.5 inline-flex items-center text-emerald-700"
                            >
                              <Pin size={14} />
                            </span>
                          )}
                          <div>
                            <Link
                              href={`/admin/blog/${post.id}/edit`}
                              className="font-semibold text-zinc-900 hover:text-[#116149] transition line-clamp-1"
                            >
                              {post.title}
                            </Link>
                            <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">
                              {post.excerpt}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${cat.badge}`}
                        >
                          {cat.label}
                        </span>
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            post.status === "published"
                              ? "bg-emerald-50/80 text-emerald-800 border border-emerald-200/60"
                              : post.status === "draft"
                              ? "bg-amber-50/80 text-amber-800 border border-amber-200/60"
                              : "bg-zinc-100 text-zinc-600 border border-zinc-200/60"
                          }`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              post.status === "published"
                                ? "bg-emerald-600"
                                : post.status === "draft"
                                ? "bg-amber-600"
                                : "bg-zinc-400"
                            }`}
                          />
                          {post.status.toUpperCase()}
                        </span>
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap text-xs text-zinc-500">
                        <span className="inline-flex items-center gap-1">
                          <Eye size={12} className="text-zinc-400" />
                          {post.viewsCount.toLocaleString()}
                        </span>
                      </td>

                      <td className="px-4 py-4 whitespace-nowrap text-xs text-zinc-400">
                        {post.publishedAt
                          ? new Date(post.publishedAt).toLocaleDateString("en-NG", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : new Date(post.createdAt).toLocaleDateString("en-NG", {
                              day: "numeric",
                              month: "short",
                            })}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-2">
                          {post.status === "published" && (
                            <Link
                              href={`/blog/${post.slug}/`}
                              target="_blank"
                              title="View live post"
                              className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
                            >
                              <ExternalLink size={15} />
                            </Link>
                          )}
                          <Link
                            href={`/admin/blog/${post.id}/edit`}
                            title="Edit article"
                            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-[#116149]"
                          >
                            <Edit size={15} />
                          </Link>
                          <button
                            onClick={() => void handleDelete(post.id, post.title)}
                            disabled={deletingId === post.id}
                            title="Delete article"
                            className="rounded-lg p-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </main>
  );
}

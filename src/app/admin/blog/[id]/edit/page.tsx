"use client";

import { useEffect, useState, use } from "react";
import { BlogEditorForm } from "../../blog-editor-form";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPost() {
      try {
        const res = await fetch(`/api/admin/blog/${id}`);
        const data = (await res.json()) as { error?: string; post?: any };
        if (!res.ok) throw new Error(data.error || "Failed to load post.");
        setPost(data.post);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to load post.");
      } finally {
        setLoading(false);
      }
    }
    void loadPost();
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl p-10 text-center text-sm text-slate-500">
        Loading article editor...
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="mx-auto max-w-xl p-10 text-center space-y-4">
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-semibold text-red-700">
          {error || "Article not found."}
        </div>
        <Link
          href="/admin/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#116149] hover:underline"
        >
          <ArrowLeft size={14} /> Back to Blog List
        </Link>
      </div>
    );
  }

  return (
    <BlogEditorForm
      isEdit={true}
      initialData={{
        id: post.id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        status: post.status,
        isPinned: post.isPinned,
        featuredImage: post.featuredImage,
      }}
    />
  );
}

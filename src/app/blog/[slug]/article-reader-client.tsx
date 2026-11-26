"use client";

import { useState } from "react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { StudyContentRenderer } from "@/components/study/study-content-renderer";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Share2,
  Check,
  BookOpen,
  ArrowRight,
  Pin,
} from "lucide-react";
import type { PublicBlogPost } from "@/lib/blog/queries";

const CATEGORY_MAP: Record<string, { label: string; badge: string }> = {
  news: { label: "JAMB News & Policy", badge: "bg-blue-50/70 text-blue-700 border-blue-200/60" },
  solution: { label: "Question Breakdown", badge: "bg-emerald-50/70 text-emerald-700 border-emerald-200/60" },
  tips: { label: "Exam Hack", badge: "bg-amber-50/70 text-amber-700 border-amber-200/60" },
  guide: { label: "University Guide", badge: "bg-purple-50/70 text-purple-700 border-purple-200/60" },
};

export default function ArticleReaderClient({ post }: { post: PublicBlogPost }) {
  const [copied, setCopied] = useState(false);

  // Always enforce trailing slash to avoid 308 redirect and preserve OG preview cards in social apps
  const articleUrl = `https://jambprep.lecterniq.com/blog/${post.slug}/`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `${post.title} — Read on JAMBPrep:\n${articleUrl}`
  )}`;

  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    post.title
  )}&url=${encodeURIComponent(articleUrl)}`;

  const cat = CATEGORY_MAP[post.category] || {
    label: post.category,
    badge: "bg-zinc-100 text-zinc-700 border-zinc-200/60",
  };

  return (
    <div className="min-h-screen bg-[#F6F8F5] text-[#092E28]">
      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/60 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-[#116149] transition">
            <ArrowLeft size={16} /> Back to Blog
          </Link>

          <Link href="/" className="flex items-center gap-2">
            <BrandMark size={24} />
            <span className="text-base font-bold text-[#092E28]">JAMBPrep</span>
          </Link>

          <Link
            href="/register"
            className="rounded-xl bg-[#116149] px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-[#0e523e] transition"
          >
            Practice CBT
          </Link>
        </div>
      </header>

      {/* Article Container */}
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400">
          <Link href="/" className="hover:text-zinc-600">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-zinc-600">Blog</Link>
          <span>/</span>
          <span className="text-zinc-600 font-medium">{cat.label}</span>
        </nav>

        {/* Article Header Card */}
        <div className="space-y-4 border-b border-zinc-200/60 pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${cat.badge}`}>
              {cat.label}
            </span>
            {post.isPinned && (
              <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200/60 bg-emerald-50/70 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                <Pin size={11} /> Featured Update
              </span>
            )}
            <span className="text-xs text-zinc-300">•</span>
            <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
              <Clock size={12} /> {post.readingTimeMinutes} min read
            </span>
            <span className="text-xs text-zinc-300">•</span>
            <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
              <Calendar size={12} />{" "}
              {post.publishedAt
                ? new Date(post.publishedAt).toLocaleDateString("en-NG", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : "Recently published"}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#092E28] leading-tight">
            {post.title}
          </h1>

          <p className="text-sm sm:text-base leading-relaxed text-zinc-600 border-l-2 border-emerald-600/80 pl-4 py-1.5 italic bg-white/70 border-y border-r border-zinc-200/40 rounded-r-xl shadow-xs">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 text-xs text-zinc-500">
            <span>By <strong className="text-zinc-800 font-medium">{post.authorName || "JAMBPrep Academic Team"}</strong></span>

            {/* Social Share Controls */}
            <div className="flex items-center gap-2">
              <span className="text-zinc-400 font-medium">Share:</span>
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-zinc-200/60 bg-white px-2.5 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-50/70 transition shadow-xs"
              >
                WhatsApp
              </a>
              <a
                href={twitterShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-zinc-200/60 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition shadow-xs"
              >
                X (Twitter)
              </a>
              <button
                type="button"
                onClick={() => void handleCopyLink()}
                className="rounded-lg border border-zinc-200/60 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition inline-flex items-center gap-1 shadow-xs"
              >
                {copied ? <Check size={12} className="text-emerald-600" /> : <Share2 size={12} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        </div>

        {/* Article Body with Markdown + KaTeX Math Rendering */}
        <article className="rounded-3xl border border-zinc-200/60 bg-white p-6 sm:p-10 shadow-xs">
          <StudyContentRenderer content={post.content} />
        </article>

        {/* High-Yield CBT Practice Conversion Card */}
        <div className="rounded-3xl border border-emerald-950/20 bg-[#092E28] p-6 sm:p-8 text-white space-y-4 shadow-sm">
          <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <BookOpen size={16} /> Ready to test your understanding?
          </div>
          <h3 className="text-xl sm:text-2xl font-bold">
            Practice 8,400+ Past Questions Under Real Exam Timers
          </h3>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-xl">
            Don’t stop at reading notes. Sit for full 4-subject CBT mocks, get instant AI explanations, 
            and drill specific topics completely offline with JAMBPrep Pro for just ₦1,000/month.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-xs font-bold text-[#092E28] shadow-xs hover:bg-zinc-100 transition"
            >
              Start Free CBT Practice <ArrowRight size={15} />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-4 py-3 text-xs font-semibold text-white hover:bg-white/10 transition"
            >
              View Pro Plans (₦1,000/mo)
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200/60 bg-white py-10 mt-16 text-center text-xs text-zinc-400">
        <div className="mx-auto max-w-5xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} LecternIQ. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-zinc-600">Home</Link>
            <Link href="/blog" className="hover:text-zinc-600 font-semibold text-zinc-800">Blog</Link>
            <Link href="/combinations" className="hover:text-zinc-600">Combinations</Link>
            <Link href="/pricing" className="hover:text-zinc-600">Pricing</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

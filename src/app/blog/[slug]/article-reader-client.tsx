"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { StudyContentRenderer } from "@/components/study/study-content-renderer";
import { useBrowserAccount } from "@/components/browser-account-boundary";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Copy,
  Check,
  BookOpen,
  ArrowRight,
  Pin,
  LayoutDashboard,
  Layers,
  Sparkles,
} from "lucide-react";
import type { PublicBlogPost } from "@/lib/blog/queries";

const CATEGORY_MAP: Record<string, { label: string; badge: string }> = {
  news: { label: "JAMB News & Policy", badge: "bg-blue-50/70 text-blue-700 border-blue-200/60" },
  solution: { label: "Question Breakdown", badge: "bg-emerald-50/70 text-emerald-700 border-emerald-200/60" },
  tips: { label: "Exam Hack", badge: "bg-amber-50/70 text-amber-700 border-amber-200/60" },
  guide: { label: "University Guide", badge: "bg-purple-50/70 text-purple-700 border-purple-200/60" },
};

function WhatsAppIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function XTwitterIcon({ className = "w-3 h-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function ArticleReaderClient({ post }: { post: PublicBlogPost }) {
  const [copied, setCopied] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { session, identity } = useBrowserAccount();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const isAuthenticated = isMounted && session.status === "authenticated" && Boolean(session.user);
  const role = identity?.user?.role;
  const homeHref = !isAuthenticated
    ? "/"
    : role === "admin"
    ? "/admin"
    : role === "school_admin"
    ? "/schools/dashboard"
    : "/dashboard";

  const homeLabel = !isAuthenticated
    ? "Home"
    : role === "admin"
    ? "Admin Studio"
    : role === "school_admin"
    ? "School Portal"
    : "Dashboard";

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
        <div className="mx-auto flex max-w-5xl items-center justify-between px-3.5 py-3 sm:px-6 sm:py-3.5">
          {/* Left: Back Link */}
          <div className="flex items-center shrink-0">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-zinc-600 hover:bg-zinc-100/70 hover:text-[#116149] transition"
              title="Return to Blog"
            >
              <ArrowLeft size={15} />
              <span className="hidden sm:inline">All Articles</span>
              <span className="sm:hidden font-medium">Blog</span>
            </Link>
          </div>

          {/* Center: Brand Identity */}
          <Link
            href={homeHref}
            className="flex items-center gap-2 px-1 text-center"
            title={homeLabel}
          >
            <BrandMark size={22} />
            <span className="text-sm sm:text-base font-bold tracking-tight text-[#092E28]">JAMBPrep</span>
          </Link>

          {/* Right: Auth-Aware Actions */}
          <div className="flex items-center gap-2 shrink-0">
            {isAuthenticated ? (
              <>
                <Link
                  href="/practice"
                  className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/60 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 transition shadow-xs"
                >
                  <Layers size={13} className="text-[#116149]" />
                  Practice
                </Link>
                <Link
                  href={homeHref}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#116149] px-3 py-1.5 sm:px-3.5 sm:py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-[#0e523e] transition"
                >
                  <LayoutDashboard size={13} />
                  <span>{homeLabel}</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-xl border border-zinc-200/60 bg-white px-2.5 py-1.5 sm:px-3 sm:py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 transition shadow-xs"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="rounded-xl bg-[#116149] px-3 py-1.5 sm:px-3.5 sm:py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-[#0e523e] transition"
                >
                  Start Free
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Article Container */}
      <main className="mx-auto max-w-3xl px-4 py-8 sm:py-10 sm:px-6 space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400 overflow-x-auto whitespace-nowrap scrollbar-none py-0.5">
          <Link href={homeHref} className="hover:text-zinc-600 font-medium shrink-0">
            {homeLabel}
          </Link>
          <span className="shrink-0">/</span>
          <Link href="/blog" className="hover:text-zinc-600 shrink-0">Blog</Link>
          <span className="shrink-0">/</span>
          <span className="text-zinc-600 font-medium shrink-0">{cat.label}</span>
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/60 bg-white px-2.5 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-50/70 hover:border-emerald-300 transition shadow-xs"
                title="Share on WhatsApp"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 fill-emerald-600 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a
                href={twitterShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/60 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50 hover:text-black transition shadow-xs"
                title="Share on X (Twitter)"
              >
                <XTwitterIcon className="h-3 w-3 fill-zinc-800 shrink-0" />
                <span>X (Twitter)</span>
              </a>
              <button
                type="button"
                onClick={() => void handleCopyLink()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/60 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition shadow-xs"
                title="Copy article link"
              >
                {copied ? <Check size={12} className="text-emerald-600 shrink-0" /> : <Copy size={12} className="text-zinc-500 shrink-0" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Article Body with Markdown + KaTeX Math Rendering */}
        <article className="rounded-3xl border border-zinc-200/60 bg-white p-6 sm:p-10 shadow-xs">
          <StudyContentRenderer content={post.content} />

          {/* Bottom Share Bar */}
          <div className="mt-10 pt-6 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
            <span className="font-medium text-zinc-700">Share this guide with other UTME candidates:</span>
            <div className="flex items-center gap-2">
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/60 bg-white px-3 py-1.5 text-xs font-medium text-emerald-700 hover:bg-emerald-50/70 hover:border-emerald-300 transition shadow-xs"
                title="Share on WhatsApp"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 fill-emerald-600 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a
                href={twitterShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/60 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 hover:text-black transition shadow-xs"
                title="Share on X (Twitter)"
              >
                <XTwitterIcon className="h-3 w-3 fill-zinc-800 shrink-0" />
                <span>X (Twitter)</span>
              </a>
              <button
                type="button"
                onClick={() => void handleCopyLink()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/60 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition shadow-xs"
                title="Copy article link"
              >
                {copied ? <Check size={12} className="text-emerald-600 shrink-0" /> : <Copy size={12} className="text-zinc-500 shrink-0" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>
        </article>

        {/* High-Yield CBT Practice Conversion Card */}
        <div className="rounded-3xl border border-emerald-950/20 bg-[#092E28] p-6 sm:p-8 text-white space-y-4 shadow-sm">
          <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <BookOpen size={16} /> {isAuthenticated ? "Ready for exam practice?" : "Ready to test your understanding?"}
          </div>
          <h3 className="text-xl sm:text-2xl font-bold">
            {isAuthenticated
              ? "Put Your Knowledge Into Practice With Realistic CBT Drills"
              : "Practice 8,400+ Past Questions Under Real Exam Timers"}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-xl">
            {isAuthenticated
              ? "Don’t stop at reading articles. Sit for full 4-subject CBT mocks, test your speed on the 8-key system, or drill past questions with instant step-by-step explanations."
              : "Don’t stop at reading notes. Sit for full 4-subject CBT mocks, get instant AI explanations, and drill specific topics completely offline with JAMBPrep Pro for just ₦1,000/month."}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  href="/practice"
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-xs font-bold text-[#092E28] shadow-xs hover:bg-zinc-100 transition"
                >
                  <Layers size={14} className="text-[#116149]" />
                  Launch CBT Practice <ArrowRight size={15} />
                </Link>
                <Link
                  href="/mock"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-4 py-3 text-xs font-semibold text-white hover:bg-white/10 transition"
                >
                  <Clock size={14} />
                  Take Full CBT Mock
                </Link>
              </>
            ) : (
              <>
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
              </>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200/60 bg-white py-10 mt-16 text-center text-xs text-zinc-400">
        <div className="mx-auto max-w-5xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} LecternIQ. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href={homeHref} className="hover:text-zinc-600">{homeLabel}</Link>
            <Link href="/blog" className="hover:text-zinc-600 font-semibold text-zinc-800">Blog</Link>
            <Link href="/combinations" className="hover:text-zinc-600">Combinations</Link>
            <Link href="/pricing" className="hover:text-zinc-600">Pricing</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { useBrowserAccount } from "@/components/browser-account-boundary";
import {
  ArrowRight,
  Clock,
  Calendar,
  Search,
  Sparkles,
  Pin,
  LayoutDashboard,
  Layers,
  BookOpen,
} from "lucide-react";
import type { PublicBlogPost } from "@/lib/blog/queries";

const CATEGORY_MAP: Record<string, { label: string; badge: string }> = {
  news: { label: "JAMB News", badge: "bg-blue-50/70 text-blue-700 border-blue-200/60" },
  solution: { label: "Question Breakdown", badge: "bg-emerald-50/70 text-emerald-700 border-emerald-200/60" },
  tips: { label: "Exam Hack", badge: "bg-amber-50/70 text-amber-700 border-amber-200/60" },
  guide: { label: "University Guide", badge: "bg-purple-50/70 text-purple-700 border-purple-200/60" },
};

export default function BlogListingClient({ initialPosts }: { initialPosts: PublicBlogPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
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

  const displayName = identity?.user?.fullName || identity?.user?.email?.split("@")[0] || "Student";

  const filteredPosts = initialPosts.filter((post) => {
    if (selectedCategory !== "all" && post.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = post.title.toLowerCase().includes(q);
      const matchExcerpt = post.excerpt.toLowerCase().includes(q);
      if (!matchTitle && !matchExcerpt) return false;
    }
    return true;
  });

  const featuredPost = filteredPosts.length > 0 && selectedCategory === "all" && !searchQuery.trim()
    ? filteredPosts[0]
    : null;

  const standardPosts = featuredPost
    ? filteredPosts.slice(1)
    : filteredPosts;

  return (
    <div className="min-h-screen bg-[#F6F8F5] text-[#092E28]">
      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/60 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-3.5 py-3 sm:px-6 sm:py-3.5">
          <Link href={homeHref} className="flex items-center gap-2" title={homeLabel}>
            <BrandMark size={24} />
            <span className="text-base sm:text-lg font-bold tracking-tight text-[#092E28]">JAMBPrep</span>
            <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold text-zinc-600">
              Blog
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-xs font-semibold text-zinc-600 md:flex">
            {isAuthenticated ? (
              <>
                <Link href="/dashboard" className="flex items-center gap-1.5 hover:text-[#116149] transition">
                  <LayoutDashboard size={13} className="text-[#116149]" /> Dashboard
                </Link>
                <Link href="/practice" className="flex items-center gap-1.5 hover:text-[#116149] transition">
                  <Layers size={13} className="text-[#116149]" /> CBT Practice
                </Link>
                <Link href="/mock" className="hover:text-[#116149] transition">
                  Full Mock
                </Link>
                <Link href="/study" className="hover:text-[#116149] transition">
                  Study Notes
                </Link>
              </>
            ) : (
              <>
                <Link href="/combinations" className="hover:text-[#116149] transition">
                  Check Combination
                </Link>
                <Link href="/mock" className="hover:text-[#116149] transition">
                  CBT Mock
                </Link>
                <Link href="/pricing" className="hover:text-[#116149] transition">
                  Pricing
                </Link>
                <Link href="/schools" className="hover:text-[#116149] transition">
                  For Schools
                </Link>
              </>
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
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
                  className="rounded-xl border border-zinc-200/60 px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 transition shadow-xs"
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

      {/* Hero Editorial Header */}
      <section className="border-b border-zinc-200/60 bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-4xl text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/60 bg-emerald-50/70 px-3 py-1 text-xs font-semibold text-emerald-800">
            <Sparkles size={13} /> Official JAMBPrep Intelligence & Insights
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#092E28] sm:text-4xl">
            JAMB News, Question Solutions & Exam Hacks
          </h1>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            Verified updates on UTME registration, step-by-step past question breakdowns, 
            prescribed text guides, and high-yield strategies to score 300+ in your exam.
          </p>

          {/* Logged-in Fast Return Banner */}
          {isAuthenticated && (
            <div className="pt-2 flex justify-center">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-4 py-1.5 text-xs font-medium text-emerald-900 hover:bg-emerald-100/80 transition shadow-xs"
              >
                <LayoutDashboard size={13} className="text-emerald-700" />
                <span>Signed in as <strong className="font-semibold text-[#116149]">{displayName}</strong></span>
                <span className="text-emerald-400">•</span>
                <span className="font-semibold text-[#116149] flex items-center gap-1">
                  Back to Dashboard <ArrowRight size={12} />
                </span>
              </Link>
            </div>
          )}

          {/* Real-time Search */}
          <div className="mx-auto max-w-md pt-4">
            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-3 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics, questions, or updates..."
                className="w-full rounded-2xl border border-zinc-200/60 bg-zinc-50/80 pl-10 pr-4 py-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-700 focus:bg-white focus:outline-none transition shadow-xs"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-8">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-zinc-200/60 pb-6">
          {[
            { id: "all", label: "All Posts" },
            { id: "news", label: "JAMB News" },
            { id: "solution", label: "Question Breakdowns" },
            { id: "tips", label: "Exam Hacks" },
            { id: "guide", label: "University Guides" },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-150 active:scale-95 cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-[#092E28] text-white shadow-xs"
                  : "border border-zinc-200/60 bg-white text-zinc-600 hover:bg-zinc-50 hover:border-zinc-300 shadow-xs"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Featured Post (Hero Card) */}
        {featuredPost && (
          <Link
            href={`/blog/${featuredPost.slug}/`}
            prefetch={true}
            className="group block overflow-hidden rounded-3xl border border-zinc-200/60 bg-white p-6 sm:p-8 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md cursor-pointer"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${
                      CATEGORY_MAP[featuredPost.category]?.badge || "bg-zinc-100 text-zinc-800"
                    }`}
                  >
                    {CATEGORY_MAP[featuredPost.category]?.label || featuredPost.category}
                  </span>
                  {featuredPost.isPinned && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200/60 bg-emerald-50/70 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                      <Pin size={11} /> Featured Update
                    </span>
                  )}
                  <span className="text-xs text-zinc-400">•</span>
                  <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                    <Clock size={12} /> {featuredPost.readingTimeMinutes} min read
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#092E28] group-hover:text-[#116149] transition">
                  {featuredPost.title}
                </h2>

                <p className="text-xs sm:text-sm leading-relaxed text-zinc-600">
                  {featuredPost.excerpt}
                </p>

                <div className="pt-2 flex items-center gap-4 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar size={13} />{" "}
                    {featuredPost.publishedAt
                      ? new Date(featuredPost.publishedAt).toLocaleDateString("en-NG", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : "Recently"}
                  </span>
                  <span>By {featuredPost.authorName || "JAMBPrep Academic Team"}</span>
                </div>
              </div>

              <div>
                <span className="inline-flex items-center gap-2 rounded-2xl bg-[#092E28] px-5 py-3 text-xs font-bold text-white shadow-xs group-hover:bg-[#116149] group-hover:translate-x-0.5 transition">
                  Read Full Article <ArrowRight size={15} />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Post Grid */}
        {filteredPosts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-zinc-200/80 bg-white p-12 text-center space-y-2">
            <h3 className="text-base font-bold text-[#092E28]">No articles found</h3>
            <p className="text-xs text-zinc-500">
              {searchQuery
                ? `No articles matched your search for "${searchQuery}".`
                : "No articles are currently published in this category. Check back soon!"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {standardPosts.map((post) => {
              const cat = CATEGORY_MAP[post.category] || {
                label: post.category,
                badge: "bg-zinc-100 text-zinc-800 border-zinc-200/60",
              };
              return (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}/`}
                  prefetch={true}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-200/60 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-md cursor-pointer active:scale-[0.99]"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${cat.badge}`}
                      >
                        {cat.label}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                        <Clock size={11} /> {post.readingTimeMinutes}m
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#092E28] group-hover:text-[#116149] transition line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-xs text-zinc-600 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-zinc-100 pt-3 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-zinc-400">
                      {post.publishedAt
                        ? new Date(post.publishedAt).toLocaleDateString("en-NG", {
                            day: "numeric",
                            month: "short",
                          })
                        : "Recent"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#116149] group-hover:translate-x-1 transition-transform">
                      Read <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>

      {/* Bottom Footer */}
      <footer className="border-t border-zinc-200/60 bg-white py-10 mt-16 text-center text-xs text-zinc-400">
        <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} LecternIQ. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href={homeHref} className="hover:text-zinc-600">{homeLabel}</Link>
            <Link href="/blog" className="hover:text-zinc-600 font-semibold text-zinc-800">Blog</Link>
            <Link href="/combinations" className="hover:text-zinc-600">Combinations</Link>
            <Link href="/pricing" className="hover:text-zinc-600">Pricing</Link>
            <Link href="/privacy" className="hover:text-zinc-600">Privacy</Link>
            <Link href="/terms" className="hover:text-zinc-600">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

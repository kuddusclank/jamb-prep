"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Newspaper, X, ArrowRight, Pin } from "lucide-react";

interface AnnouncementData {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: "news" | "solution" | "tips" | "guide";
  readingTimeMinutes: number;
  publishedAt: string | null;
}

const CATEGORY_TAGS: Record<string, string> = {
  news: "JAMB UPDATE",
  solution: "EXAM SOLUTION",
  tips: "STUDY HACK",
  guide: "ADMISSION GUIDE",
};

export function StudentNewsCard() {
  const [announcement, setAnnouncement] = useState<AnnouncementData | null>(null);
  const [isDismissed, setIsDismissed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAnnouncement() {
      try {
        const res = await fetch("/api/blog/announcement");
        if (!res.ok) return;
        const data = await res.json();
        if (data.announcement) {
          // Check if previously dismissed in localStorage
          const storageKey = `jambprep_dismissed_announcement_${data.announcement.id}`;
          if (localStorage.getItem(storageKey) === "true") {
            setIsDismissed(true);
          } else {
            setAnnouncement(data.announcement);
          }
        }
      } catch {
        // Silently fail if offline or network error
      } finally {
        setLoading(false);
      }
    }

    void loadAnnouncement();
  }, []);

  const handleDismiss = () => {
    if (!announcement) return;
    try {
      localStorage.setItem(`jambprep_dismissed_announcement_${announcement.id}`, "true");
    } catch {
      // Storage unavailable
    }
    setIsDismissed(true);
  };

  if (loading || isDismissed || !announcement) {
    return null;
  }

  const categoryTag = CATEGORY_TAGS[announcement.category] || "ANNOUNCEMENT";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-200/60 bg-white p-4 sm:p-5 shadow-xs transition hover:border-zinc-300/80">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200/60 bg-emerald-50/70 px-2 py-0.5 text-[10px] font-bold tracking-wider text-emerald-800 uppercase">
              <Pin size={10} className="text-emerald-700" /> {categoryTag}
            </span>
            <span className="text-[11px] text-zinc-400">
              {announcement.readingTimeMinutes} min read
            </span>
          </div>

          <Link href={`/blog/${announcement.slug}/`} className="block group">
            <h3 className="text-sm sm:text-base font-bold text-[#092E28] group-hover:text-[#116149] transition">
              {announcement.title}
            </h3>
          </Link>

          <p className="text-xs text-zinc-600 line-clamp-1 leading-relaxed">
            {announcement.excerpt}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/blog/${announcement.slug}/`}
            className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-[#116149] hover:underline whitespace-nowrap"
          >
            Read <ArrowRight size={13} />
          </Link>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss announcement"
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 transition"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

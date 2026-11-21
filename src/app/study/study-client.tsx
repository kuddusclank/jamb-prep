"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  BookOpen,
  ArrowLeft,
  ArrowRight,
  Search,
  Clock,
  CheckCircle2,
  Circle,
  Layers,
  ChevronRight,
  GraduationCap,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Lock,
  Sparkles,
  Building2,
} from "lucide-react";
import { StudyPageHeader } from "@/components/study/study-page-header";
import { StudyContentRenderer } from "@/components/study/study-content-renderer";
import { MathRenderer } from "@/components/math-renderer";
import StudySkeleton from "@/components/study-skeleton";
import {
  getAllStudySubjects,
  getStudySubject,
  getStudyTopic,
  searchStudyTopics,
} from "@/lib/study/study-registry";
import { useApiResource } from "@/lib/api/use-api-resource";
import type { PracticeCatalogue } from "@/lib/api/practice-dtos";
import type { ProfileData } from "@/lib/api/app-dtos";
import { useBrowserAccount } from "@/components/browser-account-boundary";
import { useNetworkStatus } from "@/lib/offline/network-state";
import { getOfflineProfile, isOfflineAccessValid } from "@/lib/offline/offline-profile-cache";

function getCleanSubjectSnippet(overview?: string | null): string {
  if (typeof overview !== "string" || !overview.trim()) {
    return "Official JAMB UTME syllabus revision and topic mastery.";
  }
  let text = overview;
  if (text.includes("---")) {
    text = text.split("---")[1] || "";
  }
  text = text.replace(/^#+[^\n]*\n+/gm, "");
  const paragraphs = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const firstParagraph = paragraphs.find((p) => !p.startsWith("#") && !p.startsWith(">")) || "";

  // Strip list items from the teaser snippet so it remains a clean, complete sentence
  const proseOnly = firstParagraph.split(/\n\s*(?:\d+[\.\)]|[-*])\s+/)[0].trim();

  let clean = proseOnly
    .replace(/[*_`$#]/g, "")
    .replace(/>\s*\[!.*\]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!clean) {
    return "Official JAMB UTME syllabus revision and topic mastery.";
  }

  // Normalize trailing punctuation if list was stripped
  clean = clean.replace(/[:\-–—]\s*$/, ".");

  if (clean.length > 150) {
    const cut = clean.slice(0, 145);
    const lastSpace = cut.lastIndexOf(" ");
    clean = (lastSpace > 100 ? cut.slice(0, lastSpace) : cut).trim() + "…";
  }

  return clean;
}

function getCleanSubjectOverview(overview?: string | null): string {
  if (typeof overview !== "string" || !overview.trim()) {
    return "Official JAMB UTME syllabus overview and exam preparation structure.";
  }
  let text = overview;
  if (text.includes("---")) {
    // Extract Part 1 (syllabus overview section between first and second divider)
    const parts = text.split("---");
    text = parts[1] || "";
  }
  // Strip main section headings like ## Overview & How JAMB Tests...
  text = text.replace(/^#+[^\n]*\n+/gm, "");
  // Strip trailing horizontal rules
  text = text.replace(/^[-*_]{3,}\s*$/gm, "");
  return text.trim() || "Official JAMB UTME syllabus overview and exam preparation structure.";
}

export interface StudyClientProps {
  initialEntitlement?: {
    isPremium?: boolean;
    isSchoolAttached?: boolean;
  };
}

export function StudyClient({ initialEntitlement }: StudyClientProps = {}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const account = useBrowserAccount();
  const userId = account.identity?.user?.id || account.session.user?.id;
  const offlineProfile = getOfflineProfile(userId);

  // Active query parameters
  const currentSubjectCode = searchParams.get("subject")?.toUpperCase() || null;
  const currentTopicSlug = searchParams.get("topic")?.toLowerCase() || null;

  // Profile & Catalogue for Entitlement Checks
  const profile = useApiResource<ProfileData>("/api/v1/profile");
  const catalogue = useApiResource<PracticeCatalogue>("/api/v1/practice/catalogue");
  const { isOffline } = useNetworkStatus();
  const offlineValidity = isOfflineAccessValid(offlineProfile);

  const isSchoolAttached = Boolean(
    initialEntitlement?.isSchoolAttached ??
    profile.data?.subscription?.isSchoolAttached ??
    offlineProfile?.subscription?.isSchoolAttached
  );

  const isPremium = Boolean(
    initialEntitlement?.isPremium ??
    profile.data?.subscription.isPremium ??
    catalogue.data?.isPremium ??
    (offlineValidity.valid ? offlineProfile?.subscription.isPremium : false)
  );

  const isCheckingSubscription =
    typeof window !== "undefined" &&
    initialEntitlement?.isPremium === undefined &&
    !profile.data &&
    !profile.error &&
    !catalogue.data &&
    !catalogue.error &&
    !offlineValidity.valid &&
    !isOffline;

  // Enrolled subjects from practice catalogue or offline cache
  const enrolledSubjectCodes = useMemo(() => {
    const codes: string[] = [];
    if (catalogue.data?.subjects && Array.isArray(catalogue.data.subjects)) {
      for (const s of catalogue.data.subjects) {
        if (typeof s === "string") {
          codes.push((s as string).toUpperCase());
        } else if (s && typeof s === "object" && "code" in s && typeof s.code === "string") {
          codes.push(s.code.toUpperCase());
        }
      }
    }
    if (codes.length === 0 && offlineProfile?.enrolledSubjects && Array.isArray(offlineProfile.enrolledSubjects)) {
      for (const s of offlineProfile.enrolledSubjects) {
        if (typeof s === "string") {
          codes.push((s as string).toUpperCase());
        } else if (s && typeof s === "object" && "code" in s && typeof s.code === "string") {
          codes.push(s.code.toUpperCase());
        }
      }
    }
    return codes.length > 0 ? codes : ["ENG", "MTH", "PHY", "CHM"];
  }, [catalogue.data?.subjects, offlineProfile?.enrolledSubjects]);

  // Tab: "enrolled" vs "all"
  const [activeTab, setActiveTab] = useState<"enrolled" | "all">("enrolled");
  const [searchQuery, setSearchQuery] = useState("");
  const [topicSearchQuery, setTopicSearchQuery] = useState("");
  const [isStrategiesOpen, setIsStrategiesOpen] = useState(false);

  // ==========================================
  // TOPIC READING PROGRESS STATE & SYNC
  // ==========================================
  const storageKey = userId
    ? `jambprep_study_read_topics_${userId}`
    : "jambprep_study_read_topics_guest";

  const [readTopicKeys, setReadTopicKeys] = useState<Set<string>>(() => new Set());
  const [readingSeconds, setReadingSeconds] = useState(0);
  const [scrolledToBottom, setScrolledToBottom] = useState(false);
  const bottomSentinelRef = React.useRef<HTMLDivElement>(null);

  // Load completed topics from localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          setReadTopicKeys(new Set(arr));
        }
      }
    } catch {
      // Ignore localStorage errors
    }
  }, [storageKey]);

  // Helper to persist updated completed topics
  const saveReadTopicKeys = (newSet: Set<string>) => {
    setReadTopicKeys(newSet);
    try {
      localStorage.setItem(storageKey, JSON.stringify(Array.from(newSet)));
    } catch {
      // Ignore localStorage errors
    }
  };

  const toggleTopicReadStatus = (subjectCode: string, topicSlug: string) => {
    const key = `${subjectCode.toUpperCase()}:${topicSlug.toLowerCase()}`;
    const next = new Set(readTopicKeys);
    if (next.has(key)) {
      next.delete(key);
    } else {
      next.add(key);
    }
    saveReadTopicKeys(next);
  };

  const markTopicRead = (subjectCode: string, topicSlug: string) => {
    const key = `${subjectCode.toUpperCase()}:${topicSlug.toLowerCase()}`;
    if (!readTopicKeys.has(key)) {
      const next = new Set(readTopicKeys);
      next.add(key);
      saveReadTopicKeys(next);
    }
  };

  // Active Subject & Topic
  const activeSubject = useMemo(() => {
    return getStudySubject(currentSubjectCode);
  }, [currentSubjectCode]);

  const activeTopic = useMemo(() => {
    if (!activeSubject || !currentTopicSlug) return null;
    return getStudyTopic(activeSubject.code, currentTopicSlug);
  }, [activeSubject, currentTopicSlug]);

  const allSubjects = useMemo(() => getAllStudySubjects(), []);

  const displayedSubjects = useMemo(() => {
    if (activeTab === "enrolled") {
      const enrolled = allSubjects.filter((s) =>
        enrolledSubjectCodes.includes(s.code.toUpperCase())
      );
      return enrolled.length > 0 ? enrolled : allSubjects.slice(0, 4);
    }
    return allSubjects;
  }, [activeTab, allSubjects, enrolledSubjectCodes]);

  // Global search results across topics
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchStudyTopics(searchQuery);
  }, [searchQuery]);

  // Filtered topics within active subject
  const filteredTopics = useMemo(() => {
    if (!activeSubject) return [];
    if (!topicSearchQuery.trim()) return activeSubject.topics;
    const q = topicSearchQuery.toLowerCase().trim();
    return activeSubject.topics.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.subtopics.some((st) => st.toLowerCase().includes(q)) ||
        t.content.toLowerCase().includes(q)
    );
  }, [activeSubject, topicSearchQuery]);

  // Navigation handlers
  const handleSelectSubject = (code: string) => {
    setTopicSearchQuery("");
    setIsStrategiesOpen(false);
    router.push(`/study?subject=${encodeURIComponent(code)}`);
  };

  const handleSelectTopic = (subjectCode: string, topicSlug: string) => {
    router.push(
      `/study?subject=${encodeURIComponent(subjectCode)}&topic=${encodeURIComponent(topicSlug)}`
    );
  };

  const handleBackToSubjects = () => {
    router.push("/study");
  };

  const handleBackToTopics = () => {
    if (activeSubject) {
      router.push(`/study?subject=${encodeURIComponent(activeSubject.code)}`);
    } else {
      router.push("/study");
    }
  };

  // Determine previous and next topics for reading view
  const { prevTopic, nextTopic } = useMemo(() => {
    if (!activeSubject || !activeTopic) return { prevTopic: null, nextTopic: null };
    const currentIndex = activeSubject.topics.findIndex((t) => t.id === activeTopic.id);
    const prev = currentIndex > 0 ? activeSubject.topics[currentIndex - 1] : null;
    const next =
      currentIndex < activeSubject.topics.length - 1
        ? activeSubject.topics[currentIndex + 1]
        : null;
    return { prevTopic: prev, nextTopic: next };
  }, [activeSubject, activeTopic]);

  // Scroll to top when topic changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentTopicSlug, currentSubjectCode]);

  // Reset timer & scroll detector when active topic changes
  useEffect(() => {
    setReadingSeconds(0);
    setScrolledToBottom(false);
  }, [activeTopic?.id]);

  // Active reading dwell timer (1s tick)
  useEffect(() => {
    if (!activeTopic) return;
    const timer = setInterval(() => {
      setReadingSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [activeTopic?.id]);

  // IntersectionObserver to detect scrolling to base of topic article
  useEffect(() => {
    if (!activeTopic) return;
    const node = bottomSentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first && first.isIntersecting) {
          setScrolledToBottom(true);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [activeTopic?.id]);

  // Dual condition auto-complete: dwell time >= 30 seconds AND scrolled to base
  useEffect(() => {
    if (!activeSubject || !activeTopic) return;
    const key = `${activeSubject.code.toUpperCase()}:${activeTopic.slug.toLowerCase()}`;
    if (!readTopicKeys.has(key) && readingSeconds >= 30 && scrolledToBottom) {
      markTopicRead(activeSubject.code, activeTopic.slug);
    }
  }, [readingSeconds, scrolledToBottom, activeSubject, activeTopic, readTopicKeys]);

  // ==========================================
  // SUBSCRIPTION & PAYWALL GATE
  // ==========================================
  if (isCheckingSubscription) {
    return <StudySkeleton />;
  }

  if (!isPremium) {
    return (
      <div className="py-6 sm:py-10 max-w-3xl mx-auto">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-12 shadow-xs text-center space-y-6">
          <div className="size-16 rounded-full bg-amber-50 text-amber-800 border border-amber-200 flex items-center justify-center mx-auto shadow-xs">
            <Lock size={28} />
          </div>

          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 text-amber-900 px-3.5 py-1 text-xs font-bold uppercase tracking-wider border border-amber-300">
              <Sparkles size={13} className="text-amber-800" /> PRO FEATURE
            </span>

            <h1 className="text-2xl sm:text-3xl sm:leading-tight font-extrabold text-[#092E28] pt-1">
              UTME Study & Subject Revision Coach
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
              Master official JAMB IBASS syllabus topics, core formulas, key definitions, and distinction exam strategies across all 25 UTME examination subjects.
            </p>
          </div>

          {/* 4 Feature Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left pt-2 max-w-2xl mx-auto">
            <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <span className="font-bold text-xs sm:text-sm text-[#092E28] flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#116149] shrink-0" />
                All 25 Official UTME Subjects
              </span>
              <p className="text-xs text-slate-600 leading-normal pl-5">
                Complete syllabus notes for Use of English, Mathematics, Physics, Chemistry, Biology, Government, Economics, and all electives.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <span className="font-bold text-xs sm:text-sm text-[#092E28] flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#116149] shrink-0" />
                250+ High-Yield Syllabus Topics
              </span>
              <p className="text-xs text-slate-600 leading-normal pl-5">
                Comprehensive candidate revision notes, definitions, formulas, and high-probability UTME exam concepts curated for Jambites.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <span className="font-bold text-xs sm:text-sm text-[#092E28] flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#116149] shrink-0" />
                10 Golden Strategies Per Subject
              </span>
              <p className="text-xs text-slate-600 leading-normal pl-5">
                250 distinct exam-room pacing tactics, common trap warnings, novel revision heuristics, and time-management rules.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-1">
              <span className="font-bold text-xs sm:text-sm text-[#092E28] flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#116149] shrink-0" />
                Direct CBT Practice Integration
              </span>
              <p className="text-xs text-slate-600 leading-normal pl-5">
                Jump straight from any syllabus topic into targeted exam questions to test your retention and speed immediately.
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
            <Link
              href="/pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#116149] text-white text-xs sm:text-sm font-bold shadow-xs hover:bg-[#0c4a37] transition cursor-pointer"
            >
              {isSchoolAttached ? (
                <>
                  <Building2 size={16} />
                  <span>Contact School Admin to Unlock</span>
                </>
              ) : (
                <>
                  <span>Unlock with Pro (₦1,000)</span>
                  <ArrowRight size={15} />
                </>
              )}
            </Link>

            <Link
              href="/dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 transition cursor-pointer"
            >
              Back to Overview
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 3: TOPIC SUMMARY READER
  // ==========================================
  if (activeSubject && activeTopic) {
    const isCurrentTopicRead = readTopicKeys.has(
      `${activeSubject.code.toUpperCase()}:${activeTopic.slug.toLowerCase()}`
    );

    return (
      <div className="space-y-6 max-w-4xl mx-auto pb-16">
        <StudyPageHeader
          breadcrumbs={
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={handleBackToSubjects}
                className="hover:text-[#092E28] transition-colors cursor-pointer"
              >
                Study
              </button>
              <span>/</span>
              <button
                type="button"
                onClick={handleBackToTopics}
                className="hover:text-[#092E28] transition-colors cursor-pointer"
              >
                {activeSubject.name}
              </button>
              <span>/</span>
              <span className="font-semibold text-slate-900 truncate max-w-[200px] sm:max-w-none">
                {activeTopic.title}
              </span>
            </div>
          }
          badge={
            isCurrentTopicRead
              ? `TOPIC ${activeTopic.order} OF ${activeSubject.totalTopics} • READ ✓`
              : `TOPIC ${activeTopic.order} OF ${activeSubject.totalTopics}`
          }
          badgeIcon={
            isCurrentTopicRead ? (
              <CheckCircle2 size={13} className="text-emerald-600" />
            ) : (
              <BookOpen size={13} className="text-[#116149]" />
            )
          }
          title={activeTopic.title}
          subtitle={`${activeSubject.name} (${activeSubject.code}) • ~${activeTopic.readingTimeMinutes} min read • Comprehensive UTME Study Note`}
          rightElement={
            <Link
              href={`/practice?subject=${encodeURIComponent(activeSubject.code)}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#092E28] text-white hover:bg-[#116149] text-xs sm:text-sm font-semibold transition shadow-xs"
            >
              <Layers size={15} />
              <span>Practice CBT</span>
            </Link>
          }
        />

        {/* Quick Topic Subheadings Pills */}
        {activeTopic.subtopics.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
            <span className="font-semibold text-slate-500 uppercase tracking-wider text-[11px] shrink-0">
              Key Sections:
            </span>
            {activeTopic.subtopics.map((st, i) => (
              <span
                key={i}
                className="shrink-0 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-medium border border-slate-200"
              >
                {st}
              </span>
            ))}
          </div>
        )}

        {/* Main Content Article */}
        <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs relative">
          <StudyContentRenderer content={activeTopic.content} />
          {/* Bottom sentinel for scroll detection */}
          <div ref={bottomSentinelRef} className="h-6 w-full" />
        </article>

        {/* Topic Reading Completion Card & Manual Button */}
        <div
          className={`p-4 sm:p-5 rounded-2xl border transition-all ${
            isCurrentTopicRead
              ? "bg-emerald-50/70 border-emerald-200 text-emerald-950"
              : "bg-white border-slate-200 text-slate-800"
          } shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                isCurrentTopicRead
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 text-slate-400 border border-slate-200"
              }`}
            >
              <CheckCircle2 size={20} />
            </div>
            <div className="space-y-0.5">
              <h4 className="text-xs sm:text-sm font-bold">
                {isCurrentTopicRead ? "Topic Marked as Read" : "Reading Dwell & Progress Tracker"}
              </h4>
              <p className="text-[11px] sm:text-xs text-slate-500">
                {isCurrentTopicRead
                  ? "Completed and logged. You can review this note anytime or jump into practice questions."
                  : readingSeconds < 30
                  ? `Active reading time: ${readingSeconds}s / 30s. Spend at least 30 seconds and scroll to the base to auto-complete.`
                  : "30s reading target reached! Scroll to the base of the note or click to mark as read."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => toggleTopicReadStatus(activeSubject.code, activeTopic.slug)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition shadow-xs cursor-pointer ${
                isCurrentTopicRead
                  ? "bg-emerald-700 text-white hover:bg-emerald-800"
                  : "bg-[#092E28] text-white hover:bg-[#116149]"
              }`}
            >
              <CheckCircle2 size={16} />
              <span>{isCurrentTopicRead ? "Marked as Read ✓" : "Mark as Read"}</span>
            </button>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
          <div>
            {prevTopic ? (
              <button
                type="button"
                onClick={() => handleSelectTopic(activeSubject.code, prevTopic.slug)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#116149] transition cursor-pointer"
              >
                <ArrowLeft size={16} className="shrink-0" />
                <span>Previous: {prevTopic.title}</span>
              </button>
            ) : (
              <div />
            )}
          </div>

          <div>
            {nextTopic ? (
              <button
                type="button"
                onClick={() => handleSelectTopic(activeSubject.code, nextTopic.slug)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#116149] transition cursor-pointer text-right"
              >
                <span>Next: {nextTopic.title}</span>
                <ArrowRight size={16} className="shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleBackToTopics}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#116149] transition cursor-pointer"
              >
                <span>Back to All Topics</span>
                <ArrowRight size={16} className="shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: SUBJECT TOPIC LIST
  // ==========================================
  if (activeSubject) {
    const completedTopicsInActiveSubject = activeSubject.topics.filter((t) =>
      readTopicKeys.has(`${activeSubject.code.toUpperCase()}:${t.slug.toLowerCase()}`)
    ).length;
    const activeSubjectProgressPercent = Math.round(
      (completedTopicsInActiveSubject / (activeSubject.totalTopics || 1)) * 100
    );

    return (
      <div className="space-y-6 max-w-5xl mx-auto pb-16">
        <StudyPageHeader
          breadcrumbs={
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleBackToSubjects}
                className="hover:text-[#092E28] transition-colors cursor-pointer"
              >
                Study
              </button>
              <span>/</span>
              <span className="font-semibold text-slate-900">
                {activeSubject.name}
              </span>
            </div>
          }
          badge={`${activeSubject.code} • ${activeSubject.questionCount} UTME QUESTIONS`}
          badgeIcon={<GraduationCap size={13} className="text-[#116149]" />}
          title={activeSubject.name}
          subtitle={`Master all ${activeSubject.totalTopics} syllabus topics for ${activeSubject.name}. Includes key formulas, definitions, and high-yield exam distinction notes.`}
          rightElement={
            <Link
              href={`/practice?subject=${encodeURIComponent(activeSubject.code)}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#092E28] text-white hover:bg-[#116149] text-xs sm:text-sm font-semibold transition shadow-xs"
            >
              <Layers size={15} />
              <span>Practice CBT Mode</span>
            </Link>
          }
        />

        {/* Subject Progress Bar Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5 shadow-xs">
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
            <div className="flex items-center gap-2">
              <span className="text-slate-900 font-bold">Topic Reading Progress</span>
              <span className="text-slate-300">|</span>
              <span className="text-emerald-700 font-semibold">
                {completedTopicsInActiveSubject} of {activeSubject.totalTopics} topics read
              </span>
            </div>
            <span className="font-mono font-bold text-emerald-800">
              {activeSubjectProgressPercent}%
            </span>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-emerald-600 h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${activeSubjectProgressPercent}%` }}
            />
          </div>
        </div>

        {/* Subject Overview Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded-md bg-slate-100 font-mono text-xs font-bold text-slate-700 border border-slate-200">
                {activeSubject.code}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                Target Timing: {activeSubject.timeTargetMinutes} Minutes in UTME
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsStrategiesOpen(!isStrategiesOpen)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#116149] hover:underline cursor-pointer"
            >
              <ShieldCheck size={14} />
              <span>
                {isStrategiesOpen ? "Hide 10 Golden Strategies" : "View 10 Golden Exam Strategies"}
              </span>
              {isStrategiesOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>

          <div className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            <StudyContentRenderer
              content={getCleanSubjectOverview(activeSubject.overview)}
              className="space-y-3.5 text-xs sm:text-sm text-slate-700"
            />
          </div>

          {/* Collapsible 10 Golden Strategies */}
          {isStrategiesOpen && activeSubject.strategies.length > 0 && (
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                10 Golden Exam Strategies for {activeSubject.name}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeSubject.strategies.map((strat) => (
                  <div
                    key={strat.number}
                    className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold shrink-0">
                        {strat.number}
                      </span>
                      <span className="text-xs font-bold text-slate-900">
                        {strat.title}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 leading-relaxed pl-7">
                      <MathRenderer content={strat.description} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Topic Search Filter */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder={`Search topics in ${activeSubject.name}...`}
              value={topicSearchQuery}
              onChange={(e) => setTopicSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#116149] focus:ring-1 focus:ring-[#116149] shadow-xs"
            />
          </div>
          {topicSearchQuery && (
            <button
              type="button"
              onClick={() => setTopicSearchQuery("")}
              className="text-xs text-slate-500 hover:text-slate-800 font-medium px-2 py-1 cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Topics List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-1">
            <span>OFFICIAL SYLLABUS TOPICS ({filteredTopics.length})</span>
            <span>STATUS / DURATION</span>
          </div>

          <div className="space-y-2.5">
            {filteredTopics.map((topic) => {
              const isTopicRead = readTopicKeys.has(
                `${activeSubject.code.toUpperCase()}:${topic.slug.toLowerCase()}`
              );

              return (
                <div
                  key={topic.id}
                  onClick={() => handleSelectTopic(activeSubject.code, topic.slug)}
                  className={`group flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border transition-all cursor-pointer ${
                    isTopicRead
                      ? "border-emerald-200 bg-emerald-50/25 hover:border-emerald-400 hover:bg-emerald-50/45"
                      : "border-slate-200 bg-white hover:border-[#116149] hover:shadow-xs"
                  }`}
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2.5">
                      {isTopicRead ? (
                        <span
                          className="flex items-center justify-center w-6 h-6 rounded-lg bg-emerald-600 text-white shrink-0 shadow-2xs"
                          title="Completed topic"
                        >
                          <CheckCircle2 size={15} />
                        </span>
                      ) : (
                        <span
                          className="flex items-center justify-center w-6 h-6 rounded-lg bg-slate-100 text-xs font-mono font-bold text-slate-400 shrink-0"
                          title="Unread topic"
                        >
                          {String(topic.order).padStart(2, "0")}
                        </span>
                      )}
                      <h3
                        className={`text-sm sm:text-base font-bold transition-colors ${
                          isTopicRead
                            ? "text-slate-900 group-hover:text-emerald-800"
                            : "text-slate-800 group-hover:text-[#116149]"
                        }`}
                      >
                        <MathRenderer content={topic.title} />
                      </h3>
                    </div>

                    {topic.subtopics.length > 0 && (
                      <p className="text-xs text-slate-500 line-clamp-1 pl-8">
                        {topic.subtopics.slice(0, 4).join(" • ")}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-auto shrink-0 pl-8 sm:pl-0">
                    <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                      <Clock size={13} />
                      <span>~{topic.readingTimeMinutes} min</span>
                    </span>

                    {isTopicRead ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-100/90 text-emerald-800 text-xs font-bold border border-emerald-200">
                        <CheckCircle2 size={13} className="text-emerald-700" />
                        <span>Read</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-500 text-xs font-medium border border-slate-200">
                        <Circle size={10} className="text-slate-400" />
                        <span>Unread</span>
                      </span>
                    )}

                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#116149] group-hover:translate-x-0.5 transition-transform">
                      <ChevronRight size={14} />
                    </span>
                  </div>
                </div>
              );
            })}

            {filteredTopics.length === 0 && (
              <div className="p-8 text-center rounded-xl border border-slate-200 bg-white space-y-2">
                <p className="text-sm font-semibold text-slate-800">
                  No topics matching "{topicSearchQuery}"
                </p>
                <p className="text-xs text-slate-500">
                  Try searching for another keyword or clear the search filter.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 1: REGISTERED SUBJECT CARDS (TIER 1)
  // ==========================================
  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      <StudyPageHeader
        badge="UTME SYLLABUS & REVISION COACH"
        badgeIcon={<BookOpen size={13} className="text-[#116149]" />}
        title="Study & Subject Summaries"
        subtitle="Master official JAMB syllabus topics, core formulas, key concepts, and exam strategies across your registered examination subjects."
        rightElement={
          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-bold text-[#092E28] shadow-xs">
              {enrolledSubjectCodes.length} Registered Subjects
            </span>
          </div>
        }
      />

      {/* Global Search Bar */}
      <div className="relative">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          placeholder="Search any syllabus topic, formula, or concept across all UTME subjects..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#116149] focus:ring-1 focus:ring-[#116149] shadow-xs"
        />
      </div>

      {/* Search Results (if searching) */}
      {searchQuery.trim() && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-1">
            <span>SEARCH RESULTS ({searchResults.length})</span>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="text-[#116149] hover:underline cursor-pointer"
            >
              Clear Search
            </button>
          </div>

          <div className="space-y-2">
            {searchResults.slice(0, 15).map(({ subject, topic }) => (
              <div
                key={topic.id}
                onClick={() => handleSelectTopic(subject.code, topic.slug)}
                className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#116149] hover:shadow-xs transition-all cursor-pointer flex items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-700">
                      {subject.code}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      {subject.name}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">
                    {topic.title}
                  </h4>
                  {topic.subtopics.length > 0 && (
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                      {topic.subtopics.join(" • ")}
                    </p>
                  )}
                </div>

                <ChevronRight size={16} className="text-slate-400 shrink-0" />
              </div>
            ))}

            {searchResults.length === 0 && (
              <div className="p-8 text-center rounded-xl border border-slate-200 bg-white text-sm text-slate-500">
                No syllabus topics found matching "{searchQuery}".
              </div>
            )}
          </div>
        </div>
      )}

      {/* Subject Segmented Tab Switcher */}
      {!searchQuery.trim() && (
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("enrolled")}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm transition-all cursor-pointer ${
                  activeTab === "enrolled"
                    ? "bg-[#092E28] text-white font-bold shadow-xs"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold"
                }`}
              >
                My Registered Subjects ({enrolledSubjectCodes.length})
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("all")}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm transition-all cursor-pointer ${
                  activeTab === "all"
                    ? "bg-[#092E28] text-white font-bold shadow-xs"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold"
                }`}
              >
                All 25 UTME Subjects
              </button>
            </div>

            <span className="text-xs text-slate-500 hidden sm:inline-block font-medium">
              {activeTab === "enrolled"
                ? "Your 4 examination course subjects"
                : "Full official JAMB IBASS catalog"}
            </span>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {displayedSubjects.map((subj) => {
              const completedInSubj = subj.topics.filter((t) =>
                readTopicKeys.has(`${subj.code.toUpperCase()}:${t.slug.toLowerCase()}`)
              ).length;
              const subjPercent = Math.round((completedInSubj / (subj.totalTopics || 1)) * 100);

              return (
                <div
                  key={subj.code}
                  onClick={() => handleSelectSubject(subj.code)}
                  className="group relative flex flex-col justify-between p-5 rounded-2xl border border-slate-200/90 bg-white hover:border-[#116149] hover:shadow-xs transition-all cursor-pointer space-y-4"
                >
                  {/* Header row */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-slate-100 font-mono text-xs font-bold text-slate-700 border border-slate-200">
                        {subj.code}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {subj.isCompulsory ? (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#116149] border border-emerald-200 text-[10.5px] font-bold">
                            Compulsory
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-50 text-slate-600 border border-slate-200 text-[10.5px] font-semibold">
                            Elective
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-[#092E28] group-hover:text-[#116149] transition-colors">
                      {subj.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                      {getCleanSubjectSnippet(subj.overview)}
                    </p>

                    {completedInSubj > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <div className="flex items-center justify-between text-[11px] font-semibold">
                          <span className="text-emerald-700 font-bold">
                            {completedInSubj} of {subj.totalTopics} read
                          </span>
                          <span className="font-mono text-emerald-800">{subjPercent}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-emerald-600 h-full rounded-full transition-all duration-300"
                            style={{ width: `${subjPercent}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer row */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3 text-slate-500 font-medium">
                      <span className="flex items-center gap-1">
                        <BookOpen size={13} />
                        <span>{subj.totalTopics} Topics</span>
                      </span>
                      <span>•</span>
                      <span className={completedInSubj > 0 ? "text-emerald-700 font-bold" : "text-slate-500"}>
                        {completedInSubj > 0 ? `${completedInSubj}/${subj.totalTopics} Read` : `${subj.questionCount} Questions`}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#116149] group-hover:translate-x-0.5 transition-transform">
                      <span>Explore Topics</span>
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

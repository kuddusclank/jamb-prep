"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/pending-link";
import { BrandMark } from "@/components/brand-mark";
import { PolicyLinks } from "@/components/legal-page";
import { useBrowserAccount } from "@/components/browser-account-boundary";
import {
  ArrowRight,
  Building2,
  Check,
  Copy,
  Download,
  Keyboard,
  LayoutDashboard,
  Monitor,
  ShieldCheck,
  Smartphone,
  Tablet,
  WifiOff,
  Zap,
} from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type PlatformKey = "windows" | "android" | "ios";

const PLATFORM_TABS: Array<{ id: PlatformKey; label: string }> = [
  { id: "windows", label: "Windows PC & Lab" },
  { id: "android", label: "Android" },
  { id: "ios", label: "iPhone & iPad" },
];

const EIGHT_KEYS: Array<{ key: string; action: string }> = [
  { key: "A – D", action: "Select option A, B, C, or D" },
  { key: "N", action: "Next question" },
  { key: "P", action: "Previous question" },
  { key: "S", action: "Submit / end exam" },
  { key: "R", action: "Reverse / clear choice" },
];

const POWERSHELL_LAB_ONELINER =
  'irm "https://jambprep.lecterniq.com/downloads/JAMBPrep-Windows-Setup.zip" -OutFile "$env:TEMP\\JAMBPrep-Setup.zip"; Expand-Archive -Force "$env:TEMP\\JAMBPrep-Setup.zip" "$env:TEMP\\JAMBPrep-Setup"; & "$env:TEMP\\JAMBPrep-Setup\\Install-JAMBPrep-Windows.cmd"';

let lastAnnouncedCopyStatus = "";

export default function DownloadClient() {
  const [isMounted, setIsMounted] = useState(false);
  const { session, identity } = useBrowserAccount();
  const isAuthenticated = isMounted && session.status === "authenticated" && Boolean(session.user);
  const role = identity?.user?.role;
  const homeHref = !isAuthenticated
    ? "/"
    : role === "admin"
      ? "/admin"
      : role === "school_admin"
        ? "/schools/dashboard"
        : "/dashboard";
  const homeLabel = role === "admin" ? "Admin" : "Dashboard";

  const [selectedPlatform, setSelectedPlatform] = useState<PlatformKey>("windows");
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [supportsWebInstall, setSupportsWebInstall] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);

  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [copyStatusText, setCopyStatusText] = useState("");
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const codeBlockRef = useRef<HTMLElement | null>(null);

  const tabRefs = useRef<Record<PlatformKey, HTMLButtonElement | null>>({
    windows: null,
    android: null,
    ios: null,
  });
  const panelRefs = useRef<Record<PlatformKey, HTMLDivElement | null>>({
    windows: null,
    android: null,
    ios: null,
  });

  // Auto-select platform on client mount based on visitor OS
  useEffect(() => {
    setIsMounted(true);
    const ua = navigator.userAgent || "";
    if (/Android/i.test(ua)) {
      setSelectedPlatform("android");
    } else if (/iPhone|iPad|iPod/i.test(ua)) {
      setSelectedPlatform("ios");
    } else {
      setSelectedPlatform("windows");
    }

    const standaloneCheck =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.matchMedia("(display-mode: window-controls-overlay)").matches ||
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone) ||
      document.referrer.includes("android-app://") ||
      document.referrer.includes("app-info://platform/microsoft-store");
    setIsStandalone(standaloneCheck);

    setSupportsWebInstall(
      typeof (navigator as Navigator & { install?: () => Promise<void> }).install === "function"
    );

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsStandalone(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  // Sync hidden="until-found" and listen for find-in-page beforematch
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    for (const { id } of PLATFORM_TABS) {
      const panel = panelRefs.current[id];
      if (!panel) continue;

      if (id === selectedPlatform) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "until-found");
      }

      const handleBeforeMatch = () => {
        setSelectedPlatform(id);
      };
      panel.addEventListener("beforematch", handleBeforeMatch);
      cleanups.push(() => panel.removeEventListener("beforematch", handleBeforeMatch));
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [selectedPlatform]);

  function activateTab(next: PlatformKey, focus = false) {
    setSelectedPlatform(next);
    const btn = tabRefs.current[next];
    if (btn) {
      if (focus) btn.focus();
      btn.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, currentIdx: number) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") {
      nextIdx = (currentIdx + 1) % PLATFORM_TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIdx = (currentIdx - 1 + PLATFORM_TABS.length) % PLATFORM_TABS.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = PLATFORM_TABS.length - 1;
    }
    if (nextIdx !== null) {
      event.preventDefault();
      activateTab(PLATFORM_TABS[nextIdx].id, true);
    }
  }

  async function handleOneClickBrowserInstall() {
    if (isInstalling) return;
    if (supportsWebInstall) {
      setIsInstalling(true);
      try {
        await (navigator as Navigator & { install: () => Promise<void> }).install();
        setIsStandalone(true);
        setDeferredPrompt(null);
      } catch {
        // User cancelled or unsupported context
      } finally {
        setIsInstalling(false);
      }
      return;
    }

    if (!deferredPrompt) return;
    const promptEvent = deferredPrompt;
    setDeferredPrompt(null);
    setIsInstalling(true);
    try {
      await promptEvent.prompt();
      const { outcome } = await promptEvent.userChoice;
      if (outcome === "accepted") {
        setIsStandalone(true);
      }
    } finally {
      setIsInstalling(false);
    }
  }

  async function handleCopyLabCommand() {
    const text = codeBlockRef.current?.innerText?.trim() || POWERSHELL_LAB_ONELINER;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      ok = false;
    }

    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    setCopyState("idle");
    setCopyStatusText("");

    let message = ok ? "Copied" : "Copy failed";
    if (message === lastAnnouncedCopyStatus) {
      message += "\u00A0";
    }
    lastAnnouncedCopyStatus = message;

    requestAnimationFrame(() => {
      setCopyState(ok ? "copied" : "failed");
      setCopyStatusText(message);
    });

    copyTimerRef.current = setTimeout(() => {
      setCopyState("idle");
      setCopyStatusText("");
    }, 2200);
  }

  const canOneClickInstall = supportsWebInstall || Boolean(deferredPrompt);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F5] text-[#092E28]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-emerald-950/10 bg-[#F6F8F5]/95 backdrop-blur-xs">
        <div className="shell flex min-h-16 items-center justify-between gap-4">
          <Link
            href={isAuthenticated ? homeHref : "/"}
            className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#092E28]"
          >
            <BrandMark size={26} />
            <span>JAMBPrep</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 text-xs font-semibold text-slate-600 md:flex">
            <Link href="/combinations" className="hover:text-[#116149] transition-colors">
              Combinations
            </Link>
            <Link href="/study" className="hover:text-[#116149] transition-colors">
              Study Notes
            </Link>
            <Link href="/blog" className="hover:text-[#116149] transition-colors">
              JAMB News
            </Link>
            <Link href="/schools" className="hover:text-[#116149] transition-colors">
              For Schools
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            {isAuthenticated ? (
              <Link
                href={homeHref}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#116149] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0c4a37] transition"
              >
                <LayoutDashboard size={14} />
                <span>{homeLabel}</span>
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="rounded-xl bg-[#116149] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0c4a37] transition"
                >
                  Start Free
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        {/* Hero */}
        <section className="border-b border-slate-200/70 bg-white py-12 sm:py-16">
          <div className="shell max-w-4xl text-center space-y-4">
            <p className="eyebrow justify-center">
              <Monitor size={13} /> OFFICIAL DESKTOP & MOBILE APPS · BY LECTERNIQ
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#092E28] sm:text-5xl">
              Practice on the same setup as{" "}
              <span className="serif-accent text-[#116149]">exam day.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600">
              Install JAMBPrep on your Windows laptop, school ICT computer lab, Android phone, or iPhone.
              Drill past questions offline and master the 8-key JAMB CBT keyboard controls before stepping into the exam hall.
            </p>

            {/* Accessible Platform Tablist */}
            <div className="pt-4 flex justify-center">
              <div
                role="tablist"
                aria-label="Choose your device platform"
                className="inline-flex max-w-full overflow-x-auto border-b border-slate-200 bg-white"
              >
                {PLATFORM_TABS.map((tab, idx) => {
                  const selected = selectedPlatform === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[tab.id] = el;
                      }}
                      id={`tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => activateTab(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className="relative flex-none px-5 py-3 text-sm font-semibold text-slate-600 hover:text-[#092E28] aria-selected:text-[#116149] after:content-[''] after:absolute after:inset-x-0 after:bottom-0 aria-selected:after:border-b-[3px] aria-selected:after:border-[#116149] transition-colors cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2 whitespace-nowrap">
                        {tab.id === "windows" && <Monitor size={16} aria-hidden="true" />}
                        {tab.id === "android" && <Smartphone size={16} aria-hidden="true" />}
                        {tab.id === "ios" && <Tablet size={16} aria-hidden="true" />}
                        <span>{tab.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Tab Panels Container (single grid cell prevents hidden="until-found" layout gaps) */}
        <section className="shell max-w-5xl py-10 sm:py-14">
          {/* 1. WINDOWS PANEL */}
          <div
            ref={(el) => {
              panelRefs.current.windows = el;
            }}
            id="panel-windows"
            role="tabpanel"
            aria-labelledby="tab-windows"
            hidden={selectedPlatform !== "windows" ? true : undefined}
          >
            <div className="space-y-8">
              <div className="grid gap-6 md:grid-cols-2">
                {/* Primary Card: Windows Desktop Download & 1-Click Install */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xs">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#116149]">
                      <Monitor size={13} aria-hidden="true" /> Windows 10 & Windows 11
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-[#092E28]">
                      JAMBPrep for Windows PC
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600">
                      Runs in a dedicated standalone CBT window with Start Menu & Desktop shortcuts, offline syllabus notes, and zero browser distractions.
                    </p>
                    <ul className="space-y-2 pt-2 text-xs sm:text-sm text-slate-700">
                      <li className="flex items-center gap-2">
                        <Check size={15} className="text-[#116149] shrink-0" aria-hidden="true" />
                        <span>Authentic 8-key CBT keyboard navigation (no mouse needed)</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check size={15} className="text-[#116149] shrink-0" aria-hidden="true" />
                        <span>Works on Windows 10 & 11 (64-bit, 32-bit & ARM)</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check size={15} className="text-[#116149] shrink-0" aria-hidden="true" />
                        <span>No Administrator password required to install</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3 pt-2">
                    {isStandalone ? (
                      <Link
                        href={isAuthenticated ? "/practice" : "/register"}
                        className="w-full inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#116149] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0c4a37] transition"
                      >
                        <span>App Installed — Launch CBT Practice</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    ) : canOneClickInstall ? (
                      <>
                        <button
                          type="button"
                          aria-disabled={isInstalling ? "true" : undefined}
                          onClick={() => void handleOneClickBrowserInstall()}
                          className="w-full inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#116149] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0c4a37] transition cursor-pointer"
                        >
                          <Zap size={16} aria-hidden="true" />
                          <span>{isInstalling ? "Starting Installer..." : "Install Desktop App Now (1-Click)"}</span>
                        </button>
                        <a
                          href="/downloads/JAMBPrep-Windows-Setup.zip"
                          download
                          className="w-full inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition"
                        >
                          <Download size={14} aria-hidden="true" />
                          <span>Or Download Offline Setup ZIP (USB / School Lab)</span>
                        </a>
                      </>
                    ) : (
                      <a
                        href="/downloads/JAMBPrep-Windows-Setup.zip"
                        download
                        className="w-full inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#116149] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0c4a37] transition"
                      >
                        <Download size={16} aria-hidden="true" />
                        <span>Download JAMBPrep for Windows (.zip)</span>
                      </a>
                    )}
                    <p className="text-[11px] text-center text-slate-500">
                      Publisher: <strong>LecternIQ</strong> · Version 1.0.2 · Free Download
                    </p>
                  </div>
                </div>

                {/* Secondary Card: School ICT Labs & CBT Centres */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-2xs">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-700">
                      <Building2 size={13} aria-hidden="true" /> School ICT Labs & CBT Centres
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-[#092E28]">
                      Deploy Across 30–50 Lab PCs
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600">
                      Setting up a secondary school computer lab or tutorial centre? Copy{" "}
                      <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
                        JAMBPrep-Windows-Setup.zip
                      </code>{" "}
                      onto a flash drive or run this one-line PowerShell command on any Windows 10/11 PC:
                    </p>

                    {/* Accessible Copyable PowerShell Block */}
                    <div className="rounded-2xl border border-slate-200 bg-slate-900 p-4 text-slate-100 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                          Windows PowerShell
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <span
                            role="status"
                            className={`text-[11px] font-semibold transition-opacity ${
                              copyState === "idle"
                                ? "opacity-0"
                                : copyState === "copied"
                                  ? "opacity-100 text-emerald-400"
                                  : "opacity-100 text-amber-300"
                            }`}
                          >
                            {copyStatusText}
                          </span>
                          <button
                            type="button"
                            onClick={() => void handleCopyLabCommand()}
                            data-copied={copyState === "copied" ? "" : undefined}
                            data-failed={copyState === "failed" ? "" : undefined}
                            aria-label="Copy Windows PowerShell install command"
                            className="inline-flex min-w-6 min-h-6 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-100 hover:bg-slate-700 transition cursor-pointer"
                          >
                            {copyState === "copied" ? (
                              <Check size={13} className="text-emerald-400" aria-hidden="true" />
                            ) : (
                              <Copy size={13} aria-hidden="true" />
                            )}
                            <span>Copy</span>
                          </button>
                        </span>
                      </div>
                      <pre className="overflow-x-auto text-xs font-mono leading-relaxed text-emerald-200">
                        <code ref={codeBlockRef} id="windows-lab-cmd">
                          {POWERSHELL_LAB_ONELINER}
                        </code>
                      </pre>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs">
                    <span className="text-slate-500">Need cohort seat licensing & scheduled lab mocks?</span>
                    <Link
                      href="/schools"
                      className="inline-flex items-center gap-1 font-bold text-[#116149] hover:underline"
                    >
                      Explore School Portal <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* 8-Key CBT Advantage Strip */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-bold text-[#092E28] flex items-center gap-2">
                      <Keyboard size={18} className="text-[#116149]" aria-hidden="true" />
                      Built for the Official JAMB 8-Key CBT System
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Sticky CBT centre mice cost candidates up to 15 minutes over 180 questions. Practice hands-on-keyboard on Windows:
                    </p>
                  </div>
                  <Link
                    href="/blog/mastering-jamb-8-key-cbt-method-without-mouse"
                    className="text-xs font-semibold text-[#116149] underline underline-offset-2 hover:text-[#092E28]"
                  >
                    Read the 8-Key Speed Guide →
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {EIGHT_KEYS.map((item) => (
                    <div
                      key={item.key}
                      className="rounded-2xl border border-slate-200/80 bg-[#F6F8F5] p-3.5 space-y-1"
                    >
                      <kbd className="inline-block rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs font-bold text-[#092E28] shadow-2xs">
                        {item.key}
                      </kbd>
                      <p className="text-xs text-slate-600 leading-snug pt-1">{item.action}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 2. ANDROID PANEL */}
          <div
            ref={(el) => {
              panelRefs.current.android = el;
            }}
            id="panel-android"
            role="tabpanel"
            aria-labelledby="tab-android"
            hidden={selectedPlatform !== "android" ? true : undefined}
          >
            <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-2xs">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#116149]">
                <Smartphone size={13} aria-hidden="true" /> Android 8.0+ · Lightweight 1.4 MB App
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight text-[#092E28]">
                  JAMBPrep for Android
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Install the official signed Android app (`com.lecterniq.jambprep`) to practice UTME past questions, weekly challenge packs, and all 25 subject study guides offline without burning mobile data.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 text-xs text-slate-700">
                <div className="rounded-2xl border border-slate-200/80 bg-[#F6F8F5] p-4 flex items-start gap-2.5">
                  <WifiOff size={16} className="text-[#116149] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Caches syllabus notes & weekly question packs for zero-data offline study.</span>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-[#F6F8F5] p-4 flex items-start gap-2.5">
                  <ShieldCheck size={16} className="text-[#116149] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Digitally signed by LecternIQ with verified Android Asset Links.</span>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <a
                  href="/downloads/JAMBPrep-Android.apk"
                  download
                  className="w-full inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#116149] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0c4a37] transition"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Android APK (1.4 MB)</span>
                </a>
                {canOneClickInstall && !isStandalone && (
                  <button
                    type="button"
                    aria-disabled={isInstalling ? "true" : undefined}
                    onClick={() => void handleOneClickBrowserInstall()}
                    className="w-full inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                  >
                    <Zap size={14} aria-hidden="true" />
                    <span>Or Install Instant Web App in Chrome (No APK Settings Needed)</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* 3. IOS PANEL */}
          <div
            ref={(el) => {
              panelRefs.current.ios = el;
            }}
            id="panel-ios"
            role="tabpanel"
            aria-labelledby="tab-ios"
            hidden={selectedPlatform !== "ios" ? true : undefined}
          >
            <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6 shadow-2xs">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#116149]">
                <Tablet size={13} aria-hidden="true" /> iPhone & iPad · iOS 15.4+
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight text-[#092E28]">
                  Install JAMBPrep on iPhone or iPad
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Add JAMBPrep directly to your Home Screen from Safari for a full-screen native iOS experience with offline study support:
                </p>
              </div>

              <ol className="space-y-3 text-sm text-slate-700">
                <li className="rounded-2xl border border-slate-200/80 bg-[#F6F8F5] p-4 flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#116149] text-xs font-bold text-white">
                    1
                  </span>
                  <span>
                    Open <strong>jambprep.lecterniq.com</strong> in <strong>Safari</strong> and tap the{" "}
                    <strong>Share</strong> button (square with an upward arrow) at the bottom of the screen.
                  </span>
                </li>
                <li className="rounded-2xl border border-slate-200/80 bg-[#F6F8F5] p-4 flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#116149] text-xs font-bold text-white">
                    2
                  </span>
                  <span>
                    Scroll down the share sheet and tap <strong>Add to Home Screen</strong>.
                  </span>
                </li>
                <li className="rounded-2xl border border-slate-200/80 bg-[#F6F8F5] p-4 flex items-start gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#116149] text-xs font-bold text-white">
                    3
                  </span>
                  <span>
                    Tap <strong>Add</strong> in the top-right corner — JAMBPrep now launches full-screen from your Home Screen like any App Store app.
                  </span>
                </li>
              </ol>
            </div>
          </div>
        </section>
      </main>

      <footer className="shell flex flex-col justify-between gap-5 border-t border-slate-200/70 py-9 text-xs text-slate-500 sm:flex-row">
        <span className="text-base font-bold text-[#092E28]">JAMBPrep by LecternIQ</span>
        <p className="max-w-md leading-relaxed">
          An independent UTME preparation platform. Not affiliated with the Joint Admissions and Matriculation Board.
        </p>
        <PolicyLinks className="sm:justify-end" />
      </footer>
    </div>
  );
}

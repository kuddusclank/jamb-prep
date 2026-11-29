"use client";

import { useState, useEffect } from "react";
import { X, ExternalLink } from "lucide-react";

const WHATSAPP_CHANNEL_URL = "https://whatsapp.com/channel/0029VbDUuq0C1Fu5dXjTsw38";
const DISMISSED_KEY = "jambprep_whatsapp_channel_dismissed";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function WhatsAppChannelPrompt() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Suppress in standalone / installed PWA if user preferred
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone) ||
      window.location.search.includes("source=pwa") ||
      document.referrer.includes("android-app://");

    if (isStandalone) return;

    try {
      const dismissed = localStorage.getItem(DISMISSED_KEY);
      if (!dismissed) {
        // Show after 2.5 seconds delay so page renders smoothly first
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, 2500);
        return () => clearTimeout(timer);
      }
    } catch {
      // Storage unavailable
    }
  }, []);

  const dismiss = () => {
    setIsOpen(false);
    try {
      localStorage.setItem(DISMISSED_KEY, "true");
    } catch {
      // Storage unavailable
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        dismiss();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-channel-prompt-title"
      onClick={dismiss}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950 via-[#092E28] to-emerald-900 p-5 sm:p-7 text-white shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ambient subtle decorative lights */}
        <div className="absolute -top-20 -right-20 w-44 h-44 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-44 h-44 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          {/* Header Badge & Close Button */}
          <div className="flex items-center justify-between gap-3 mb-3.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider border border-emerald-400/20">
              <WhatsAppIcon className="h-3 w-3 fill-emerald-300 shrink-0" />
              <span>Official WhatsApp Channel</span>
            </span>

            <button
              type="button"
              onClick={dismiss}
              className="flex size-7 sm:size-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-emerald-100 hover:text-white transition cursor-pointer active:scale-95 border border-white/10"
              aria-label="Close dialog"
            >
              <X size={15} />
            </button>
          </div>

          <h2 id="whatsapp-channel-prompt-title" className="text-lg sm:text-xl font-bold tracking-tight text-white">
            Join the JAMBPrep Community
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
            Get instant JAMB 2027 alerts, official syllabus updates, key revision guides, and free weekly mock links directly on WhatsApp.
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5 text-[11px]">
            <span className="px-2.5 py-1 rounded-lg bg-white/10 text-emerald-100 font-medium">⚡ JAMB 2027 Alerts</span>
            <span className="px-2.5 py-1 rounded-lg bg-white/10 text-emerald-100 font-medium">📝 Daily Question Drills</span>
            <span className="px-2.5 py-1 rounded-lg bg-white/10 text-emerald-100 font-medium">🏆 Mock Timetables</span>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
            <a
              href={WHATSAPP_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={dismiss}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-bold px-5 py-3 text-xs sm:text-sm transition-all shadow-md active:scale-95 cursor-pointer flex-1 text-center"
            >
              <WhatsAppIcon className="h-4 w-4 fill-slate-950" />
              <span>Follow on WhatsApp</span>
              <ExternalLink size={13} className="stroke-[2.5]" />
            </a>
            <button
              type="button"
              onClick={dismiss}
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-emerald-100 hover:bg-white/20 transition cursor-pointer"
            >
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

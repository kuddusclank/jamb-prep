"use client";

import { useState, useEffect, useRef } from "react";
import { Search, X, BookOpen, ArrowRight, Globe, Loader2, Sparkles } from "lucide-react";
import type { UtmeWordEntry } from "@/lib/dictionary/types";
import { DictionaryService } from "@/lib/dictionary/dictionary-service";
import { UTME_LEXICON } from "@/lib/dictionary/utme-lexicon-data";
import { WordInspectorSheet } from "./word-inspector-sheet";

interface QuickLookupDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const FEATURED_WORDS: UtmeWordEntry[] = UTME_LEXICON.slice(0, 8);

export function QuickLookupDialog({ isOpen, onClose }: QuickLookupDialogProps) {
  const [query, setQuery] = useState("");
  const [selectedWord, setSelectedWord] = useState<UtmeWordEntry | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isSearchingOnline, setIsSearchingOnline] = useState(false);
  const [onlineResult, setOnlineResult] = useState<UtmeWordEntry | null>(null);
  const [searchedWord, setSearchedWord] = useState("");
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const cleanQuery = query.trim().toLowerCase().replace(/[^a-z-]/g, "");

  // Compute local ranked matches
  const localMatches = cleanQuery ? DictionaryService.searchWords(cleanQuery) : [];
  const exactLocalMatch =
    localMatches.length > 0 && localMatches[0].word.toLowerCase() === cleanQuery
      ? localMatches[0]
      : null;

  // Auto-search Free Dictionary API if query is >= 2 letters and no exact local entry
  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    if (!cleanQuery || cleanQuery.length < 2) {
      setIsSearchingOnline(false);
      setOnlineResult(null);
      setSearchedWord("");
      return;
    }

    if (exactLocalMatch) {
      setIsSearchingOnline(false);
      setOnlineResult(null);
      setSearchedWord("");
      return;
    }

    setIsSearchingOnline(true);
    setSearchedWord(cleanQuery);
    debounceTimerRef.current = setTimeout(async () => {
      try {
        const res = await DictionaryService.lookupWordOnline(cleanQuery);
        setOnlineResult(res);
      } catch {
        setOnlineResult(null);
      } finally {
        setIsSearchingOnline(false);
      }
    }, 350);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [cleanQuery, exactLocalMatch]);

  if (!isOpen) return null;

  const handleSelectWord = (entry: UtmeWordEntry) => {
    setSelectedWord(entry);
    setIsSheetOpen(true);
  };

  const handleManualSearch = async () => {
    if (!cleanQuery || cleanQuery.length < 2) return;
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    setIsSearchingOnline(true);
    setSearchedWord(cleanQuery);
    try {
      const res = await DictionaryService.lookupWordOnline(cleanQuery);
      setOnlineResult(res);
    } catch {
      setOnlineResult(null);
    } finally {
      setIsSearchingOnline(false);
    }
  };

  const showOnlineCard = Boolean(
    onlineResult && onlineResult.word.toLowerCase() === cleanQuery
  );

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24 animate-in fade-in duration-150"
        onClick={onClose}
      >
        <div
          className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 px-6 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-emerald-100 text-[#116149]">
                <BookOpen size={18} />
              </span>
              <div>
                <h2 className="text-base font-bold text-slate-800">Quick UTME Dictionary</h2>
                <p className="text-[11px] text-slate-400">Oral English Past Questions & Global Dictionary</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>

          {/* Search Box */}
          <div className="p-4 px-6 bg-slate-50 border-b border-slate-100">
            <div className="relative">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                autoFocus
                placeholder="Type any word (e.g. suggest, subtle, ambiguous)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") void handleManualSearch();
                }}
                className="w-full pl-10 pr-10 py-3 rounded-2xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#116149] focus:border-transparent transition"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setOnlineResult(null);
                    setIsSearchingOnline(false);
                  }}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          {/* Results List */}
          <div className="max-h-80 overflow-y-auto p-4 px-6 divide-y divide-slate-100">
            {/* 1. Online Search In-Progress Loader */}
            {isSearchingOnline && (
              <div className="py-3 px-3 mb-2 rounded-2xl bg-emerald-50/70 border border-emerald-100 flex items-center justify-between text-xs text-emerald-800">
                <span className="flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin text-[#116149]" />
                  <span>Looking up &ldquo;<strong>{cleanQuery}</strong>&rdquo; in dictionary...</span>
                </span>
                <span className="text-[10px] text-emerald-600 font-medium">Free Dictionary API</span>
              </div>
            )}

            {/* 2. Direct Online Result (e.g. "suggest") */}
            {showOnlineCard && onlineResult && (
              <div className="pb-3 mb-2 border-b border-emerald-100">
                <div className="flex items-center justify-between mb-1.5 px-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
                    <Globe size={12} className="text-emerald-700" /> Dictionary Definition
                  </span>
                  <span className="text-[10px] text-emerald-600 bg-emerald-100/70 px-1.5 py-0.5 rounded font-medium">
                    Verified Online
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectWord(onlineResult)}
                  className="w-full text-left p-3.5 rounded-2xl bg-emerald-50/80 hover:bg-emerald-100/80 border border-emerald-200/80 transition-all group shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-base text-[#092E28] capitalize group-hover:text-[#116149]">
                        {onlineResult.word}
                      </span>
                      <span className="text-xs text-slate-500 font-mono">
                        {onlineResult.phonetics.ipa}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-white/90 border border-emerald-200 px-1.5 py-0.5 rounded-sm">
                        {onlineResult.partOfSpeech}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#116149] group-hover:translate-x-0.5 transition-transform">
                      Inspect <ArrowRight size={14} />
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed mt-1.5 line-clamp-2">
                    {onlineResult.definition}
                  </p>
                </button>
              </div>
            )}

            {/* 3. Local UTME Lexicon Matches */}
            {localMatches.length > 0 ? (
              <div className="pt-1">
                {showOnlineCard && (
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 py-1.5 px-2">
                    Related UTME Past Question Words
                  </p>
                )}
                {localMatches.map((entry) => (
                  <button
                    key={entry.word}
                    type="button"
                    onClick={() => handleSelectWord(entry)}
                    className="w-full text-left py-3 px-2 flex items-center justify-between rounded-xl hover:bg-slate-50 transition-colors group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800 group-hover:text-[#116149] capitalize">
                          {entry.word}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">
                          {entry.phonetics.ipa}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/70 px-1.5 py-0.5 rounded-sm">
                          {entry.partOfSpeech}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">
                        {entry.definition}
                      </p>
                    </div>
                    <ArrowRight
                      size={16}
                      className="text-slate-300 group-hover:text-[#116149] transition-transform group-hover:translate-x-0.5 shrink-0 ml-2"
                    />
                  </button>
                ))}
              </div>
            ) : cleanQuery && !isSearchingOnline && !showOnlineCard ? (
              <div className="py-8 text-center space-y-2">
                <p className="text-sm font-semibold text-slate-700">
                  No definition found for &ldquo;{query}&rdquo;
                </p>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Check your spelling or try searching for the root or base form of the word.
                </p>
                <button
                  type="button"
                  onClick={() => void handleManualSearch()}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#116149] text-white font-medium text-xs hover:bg-[#0e523e] transition"
                >
                  Retry Search
                </button>
              </div>
            ) : null}

            {/* 4. Empty State: High-Yield Vocabulary Showcase */}
            {!cleanQuery && (
              <div className="pt-2">
                <div className="flex items-center gap-1.5 pb-2 px-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <Sparkles size={12} className="text-amber-500" /> Recommended UTME Vocabulary
                </div>
                {FEATURED_WORDS.map((entry) => (
                  <button
                    key={entry.word}
                    type="button"
                    onClick={() => handleSelectWord(entry)}
                    className="w-full text-left py-2.5 px-2 flex items-center justify-between rounded-xl hover:bg-slate-50 transition-colors group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-800 group-hover:text-[#116149] capitalize text-xs">
                          {entry.word}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono">
                          {entry.phonetics.ipa}
                        </span>
                        <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded">
                          {entry.partOfSpeech}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        {entry.definition}
                      </p>
                    </div>
                    <ArrowRight size={14} className="text-slate-300 group-hover:text-[#116149] shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <WordInspectorSheet
        wordEntry={selectedWord}
        isOpen={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
      />
    </>
  );
}

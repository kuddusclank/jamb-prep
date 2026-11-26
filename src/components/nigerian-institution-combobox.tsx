"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { Check, ChevronDown, Search, X, School } from "lucide-react";
import {
  NIGERIAN_INSTITUTIONS,
  POPULAR_INSTITUTIONS,
  type NigerianInstitution,
} from "@/lib/data/nigerian-universities";

interface NigerianInstitutionComboboxProps {
  id?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function NigerianInstitutionCombobox({
  id = "targetInstitution",
  name = "targetInstitution",
  value,
  onChange,
  placeholder = "Search for university (e.g. UNILORIN, UNILAG, OAU, KWASU)",
  className = "",
}: NigerianInstitutionComboboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync internal search query display with external value
  useEffect(() => {
    if (!isOpen) {
      setQuery(value || "");
    }
  }, [value, isOpen]);

  // Handle clicking outside to dismiss dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setQuery(value || "");
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [value]);

  // Filtered institutions
  const filteredInstitutions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return POPULAR_INSTITUTIONS;
    }

    return NIGERIAN_INSTITUTIONS.filter((inst) => {
      if (inst.name.toLowerCase().includes(q)) return true;
      if (inst.shortName.toLowerCase().includes(q)) return true;
      if (inst.fullName.toLowerCase().includes(q)) return true;
      if (inst.state.toLowerCase().includes(q)) return true;
      return inst.aliases.some((alias) => alias.includes(q));
    }).slice(0, 50); // limit to top 50 matches for fast rendering
  }, [query]);

  const handleSelect = (inst: NigerianInstitution) => {
    onChange(inst.fullName);
    setQuery(inst.fullName);
    setIsOpen(false);
  };

  const handleCustomUse = () => {
    const custom = query.trim();
    if (custom) {
      onChange(custom);
      setIsOpen(false);
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange("");
    setQuery("");
    inputRef.current?.focus();
  };

  const getBadgeColor = (category: NigerianInstitution["category"]) => {
    switch (category) {
      case "Federal":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "State":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Private":
        return "bg-purple-50 text-purple-700 border-purple-200";
      default:
        return "bg-amber-50 text-amber-700 border-amber-200";
    }
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* Hidden input for form submissions */}
      <input type="hidden" id={id} name={name} value={value} />

      {/* Combobox Trigger & Search Input */}
      <div className="relative flex items-center">
        <div className="absolute left-3.5 text-slate-400 pointer-events-none">
          <Search size={16} />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full min-h-12 rounded-xl border border-slate-300 bg-white pl-10 pr-16 text-sm text-[#092E28] placeholder:text-slate-400 focus:border-[#116149] focus:ring-1 focus:ring-[#116149] focus:outline-hidden transition-all shadow-2xs"
        />

        <div className="absolute right-2.5 flex items-center gap-1">
          {value && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition"
              title="Clear selection"
            >
              <X size={15} />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setIsOpen(!isOpen);
              inputRef.current?.focus();
            }}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg transition"
            title="Toggle university list"
          >
            <ChevronDown
              size={16}
              className={`transition-transform duration-200 ${isOpen ? "rotate-180 text-[#116149]" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 mt-1.5 w-full rounded-2xl border border-slate-200 bg-white p-2 shadow-xl animate-in fade-in-0 zoom-in-95 duration-100">
          <div className="px-2 py-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100 mb-1">
            <span>
              {query.trim()
                ? `Matching Institutions (${filteredInstitutions.length})`
                : "Popular Universities in Nigeria"}
            </span>
            <span className="text-[10px] text-slate-400 lowercase font-normal">
              Type acronym e.g. UNILAG, UNILORIN
            </span>
          </div>

          <div className="max-h-64 overflow-y-auto divide-y divide-slate-50 overscroll-contain">
            {filteredInstitutions.length > 0 ? (
              filteredInstitutions.map((inst) => {
                const isSelected = value === inst.fullName || value === inst.name;
                return (
                  <button
                    key={inst.id}
                    type="button"
                    onClick={() => handleSelect(inst)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-colors cursor-pointer group ${
                      isSelected ? "bg-emerald-50 text-[#116149]" : "hover:bg-slate-50 text-slate-800"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0 pr-2">
                      <div
                        className={`size-7 rounded-lg flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? "bg-[#116149] text-white border-[#116149]"
                            : "bg-slate-100 text-slate-500 border-slate-200 group-hover:border-slate-300"
                        }`}
                      >
                        <School size={14} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-semibold truncate leading-tight">
                          {inst.fullName}
                        </div>
                        <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                          <span>{inst.state} State</span>
                          <span>•</span>
                          <span>{inst.category}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-bold border ${getBadgeColor(
                          inst.category
                        )}`}
                      >
                        {inst.category}
                      </span>
                      {isSelected && <Check size={16} className="text-[#116149] shrink-0" />}
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="p-4 text-center space-y-3">
                <p className="text-xs text-slate-500">
                  No institution found matching &ldquo;<span className="font-semibold text-slate-800">{query}</span>&rdquo;
                </p>
                <button
                  type="button"
                  onClick={handleCustomUse}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-semibold text-[#116149] hover:bg-emerald-100 transition cursor-pointer"
                >
                  Use &ldquo;{query}&rdquo; anyway
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

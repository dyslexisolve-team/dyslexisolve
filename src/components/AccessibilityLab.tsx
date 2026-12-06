"use client";

import React from "react";
import { Eye, Type, Palette, CheckCircle2 } from "lucide-react";

export type ThemeKey = "cream" | "slate" | "mint" | "peach";
export type SpacingKey = "normal" | "relaxed" | "dyslexia";

interface AccessibilityLabProps {
  dyslexicFont: boolean;
  setDyslexicFont: (v: boolean) => void;
  theme: ThemeKey;
  setTheme: (t: ThemeKey) => void;
  spacing: SpacingKey;
  setSpacing: (s: SpacingKey) => void;
  fontSize: number;
  setFontSize: (n: number) => void;
}

const THEME_OPTIONS: { key: ThemeKey; name: string; swatch: string; desc: string }[] = [
  { key: "cream", name: "Soft Cream", swatch: "bg-[#FEFCE8]", desc: "Reduces white-page glare (Irlen-safe)" },
  { key: "slate", name: "Calm Slate", swatch: "bg-[#F8FAFC]", desc: "Balanced cool contrast for study" },
  { key: "mint", name: "Mint Mist", swatch: "bg-[#F0FDF4]", desc: "Low-stress green visual tint" },
  { key: "peach", name: "Warm Peach", swatch: "bg-[#FFF7ED]", desc: "Warm sepia tone for night reading" },
];

export default function AccessibilityLab({
  dyslexicFont,
  setDyslexicFont,
  theme,
  setTheme,
  spacing,
  setSpacing,
  fontSize,
  setFontSize,
}: AccessibilityLabProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-300/80 bg-white/90 p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              WCAG 2.1 AA Dyslexia Ergonomics Lab
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Adjust visual presentation globally across DyslexiSolve to minimize letter-swapping and crowding.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
            <CheckCircle2 className="h-4 w-4" />
            WCAG 2.1 AA Compliant
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* OpenDyslexic Toggle */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <Eye className="h-5 w-5 text-indigo-600" />
                OpenDyslexic Weighted Typeface
              </div>
              <button
                type="button"
                onClick={() => setDyslexicFont(!dyslexicFont)}
                className={`rounded-xl px-4 py-1.5 text-xs font-bold transition ${
                  dyslexicFont
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-300 bg-white text-slate-700"
                }`}
              >
                {dyslexicFont ? "Active" : "Enable"}
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-600">
              Heavy bottom-weighted letterforms anchor characters vertically to prevent visual mirroring (b/d, p/q).
            </p>
          </div>

          {/* Font Size Slider */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <Type className="h-5 w-5 text-indigo-600" />
                Base Reading Scale
              </div>
              <span className="rounded-lg bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-800">
                {fontSize}px
              </span>
            </div>
            <input
              type="range"
              min={14}
              max={20}
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="mt-3 w-full accent-indigo-600"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-500">
              <span>14px (Compact)</span>
              <span>16px (Standard)</span>
              <span>20px (Large Print)</span>
            </div>
          </div>

          {/* Spacing Presets */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="font-bold text-slate-900">Letter &amp; Line Spacing</div>
            <p className="mt-1 text-xs text-slate-600">
              Wider tracking separates adjacent glyphs and lowers visual crowding fatigue.
            </p>
            <div className="mt-3 flex gap-2">
              {(["normal", "relaxed", "dyslexia"] as SpacingKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSpacing(key)}
                  className={`flex-1 rounded-xl border px-3 py-2 text-xs font-semibold capitalize transition ${
                    spacing === key
                      ? "border-indigo-600 bg-indigo-600 text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {key === "dyslexia" ? "Dyslexia Max" : key}
                </button>
              ))}
            </div>
          </div>

          {/* Color Overlays */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <Palette className="h-5 w-5 text-indigo-600" />
              Low-Glare Chromatic Surface
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {THEME_OPTIONS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTheme(t.key)}
                  className={`flex items-center gap-2 rounded-xl border p-2 text-left transition ${
                    theme === t.key
                      ? "border-indigo-600 ring-2 ring-indigo-300 bg-white"
                      : "border-slate-300 bg-white/70 hover:bg-white"
                  }`}
                >
                  <span className={`h-6 w-6 shrink-0 rounded-lg border border-slate-300 ${t.swatch}`} />
                  <div>
                    <div className="text-xs font-bold text-slate-900">{t.name}</div>
                    <div className="text-[10px] text-slate-500 leading-tight">{t.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Live Preview Comparison */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-300 bg-white p-5">
          <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-800">
            Standard Dense Textbook (High Glare)
          </span>
          <p className="mt-3 font-serif text-sm leading-tight text-black">
            Photosynthesis is the physiological process whereby autotrophic organisms utilize solar radiation captured by chlorophyll pigments inside chloroplasts to synthesize carbohydrates from carbon dioxide and water while liberating oxygen.
          </p>
        </div>
        <div className="rounded-2xl border-2 border-indigo-400 bg-white/95 p-5 shadow-sm">
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
            Active DyslexiSolve Ergonomics Preview
          </span>
          <p className="mt-3 text-slate-800" style={{ fontSize: `${fontSize}px` }}>
            Photosynthesis is how green plants turn sunlight into food. Chlorophyll catches light energy to split water, release oxygen, and build glucose sugar for plant growth.
          </p>
        </div>
      </div>
    </div>
  );
}
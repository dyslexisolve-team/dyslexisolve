"use client";

import React from "react";
import {
  ArrowRight,
  Sparkles,
  BrainCircuit,
  ShieldCheck,
  Accessibility,
  Cpu,
  Layers,
  Play,
} from "lucide-react";
import NeuralCanvas from "./NeuralCanvas";

interface HeroSectionProps {
  onLaunchStudio: () => void;
  onExploreArchitecture: () => void;
  dyslexicFont: boolean;
  onToggleDyslexic: () => void;
}

export default function HeroSection({
  onLaunchStudio,
  onExploreArchitecture,
  dyslexicFont,
  onToggleDyslexic,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#060913] text-white">
      {/* Animated Neural Mind-Map Motion Background */}
      <div className="bg-grid-dark absolute inset-0" />
      <NeuralCanvas />

      {/* Ambient Atmospheric Glows */}
      <div className="animate-pulse-glow pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-indigo-600/25 blur-[130px]" />
      <div className="animate-pulse-glow pointer-events-none absolute bottom-0 right-1/4 h-[380px] w-[380px] rounded-full bg-cyan-500/20 blur-[130px]" />

      {/* Optional Local Video Support: drop any topic video at public/hero-bg.mp4 and uncomment below */}
      {/*
      <video
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-screen"
      >
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>
      */}

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-28 lg:pb-28 lg:pt-32">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold text-indigo-200 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Stage 1 Live Prototype • Generative AI + Visual-Spatial EdTech
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Turn Dense Academic Text into{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
                Interactive Mind Maps
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Built specifically for students with dyslexia. DyslexiSolve offloads linear reading fatigue by translating complex textbook paragraphs into structured, color-coded visual knowledge graphs with WCAG 2.1 AA typography and voice read-aloud.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onLaunchStudio}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110"
              >
                <Sparkles className="h-4 w-4" />
                Launch Interactive Studio
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onExploreArchitecture}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-white/5 px-5 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition hover:border-slate-500 hover:bg-white/10"
              >
                <Play className="h-4 w-4 text-sky-400" />
                View 3-Tier Architecture
              </button>

              <button
                type="button"
                onClick={onToggleDyslexic}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3.5 text-xs font-bold transition ${
                  dyslexicFont
                    ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200"
                    : "border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-indigo-400/50"
                }`}
              >
                <Accessibility className="h-4 w-4" />
                Dyslexia Font: {dyslexicFont ? "ON" : "OFF"}
              </button>
            </div>
          </div>

          {/* Right Animated Transformation Preview Card */}
          <div className="lg:col-span-5">
            <div className="animate-float-slow rounded-3xl border border-white/15 bg-slate-900/75 p-5 shadow-2xl shadow-indigo-950/60 backdrop-blur-xl">
              {/* Window Dots */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  pipeline://text-to-graph
                </span>
              </div>

              {/* Input Snippet */}
              <div className="mt-4 rounded-xl border border-white/10 bg-slate-950/70 p-3.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-rose-300">Raw Linear Text</span>
                  <span className="font-mono text-slate-400">1,200 tokens</span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs text-slate-400 leading-relaxed">
                  Photosynthesis converts light energy captured by chlorophyll inside chloroplasts into ATP during light reactions and glucose during the Calvin Cycle...
                </p>
              </div>

              {/* Animated Processing Bar */}
              <div className="my-3.5 flex items-center justify-center gap-2 text-[11px] font-semibold text-sky-300">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent" />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 font-mono">
                  <BrainCircuit className="h-3.5 w-3.5" />
                  Cᵣ = 80.0% Compressed
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent" />
              </div>

              {/* Visual Mind Map Preview */}
              <div className="rounded-xl border border-indigo-400/25 bg-gradient-to-b from-indigo-950/70 to-slate-950/90 p-4">
                <div className="mx-auto w-fit rounded-xl border border-indigo-400 bg-indigo-500/25 px-4 py-1.5 text-center text-xs font-bold text-white shadow-md shadow-indigo-500/20">
                  Photosynthesis
                </div>

                {/* Connector SVG */}
                <svg
                  viewBox="0 0 260 28"
                  className="mx-auto my-0.5 h-7 w-64 text-indigo-400/70"
                  fill="none"
                >
                  <path
                    d="M130 0 V12 M130 12 H45 V28 M130 12 V28 M130 12 H215 V28"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>

                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg border border-amber-400/40 bg-amber-500/15 p-2 text-center">
                    <div className="text-[11px] font-bold text-amber-200">Chlorophyll</div>
                    <div className="mt-0.5 text-[10px] text-slate-300">Light Pigment</div>
                  </div>
                  <div className="rounded-lg border border-sky-400/40 bg-sky-500/15 p-2 text-center">
                    <div className="text-[11px] font-bold text-sky-200">Light Rxns</div>
                    <div className="mt-0.5 text-[10px] text-slate-300">ATP + O₂</div>
                  </div>
                  <div className="rounded-lg border border-emerald-400/40 bg-emerald-500/15 p-2 text-center">
                    <div className="text-[11px] font-bold text-emerald-200">Calvin Cycle</div>
                    <div className="mt-0.5 text-[10px] text-slate-300">Glucose Fuel</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enterprise Metrics Bar */}
        <div className="mt-16 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 md:grid-cols-4">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-indigo-500/15 p-2.5 text-indigo-300">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xl font-extrabold text-white">65%–85%</div>
              <div className="text-xs text-slate-400">Token Compression (Cᵣ)</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-emerald-500/15 p-2.5 text-emerald-300">
              <Accessibility className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xl font-extrabold text-white">WCAG 2.1 AA</div>
              <div className="text-xs text-slate-400">OpenDyslexic &amp; Pastel UI</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-sky-500/15 p-2.5 text-sky-300">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xl font-extrabold text-white">3-Tier Edge</div>
              <div className="text-xs text-slate-400">Next.js + React Flow + SQL</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-amber-500/15 p-2.5 text-amber-300">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xl font-extrabold text-white">Zero-Login</div>
              <div className="text-xs text-slate-400">Stateless RAM Privacy</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
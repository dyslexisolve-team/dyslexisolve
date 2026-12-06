"use client";

import React from "react";
import {
  Cpu,
  Database,
  Server,
  Monitor,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const STAGE_MILESTONES = [
  { label: "15-Paper Literature Survey & Gap Analysis (2024–2026)", stage: "Stage 1", done: true },
  { label: "3-Tier Serverless Architecture & Graph Theory Model (G=(V,E), Cr)", stage: "Stage 1", done: true },
  { label: "Dyslexia-Friendly React.js SPA & Interactive React Flow Prototype", stage: "Stage 1", done: true },
  { label: "Next.js Serverless API Middleware (/api/generate-map) & Validation", stage: "Stage 1", done: true },
  { label: "Prisma ORM Schema Blueprint (User, MindMap, AccessibilityPref)", stage: "Stage 1", done: true },
  { label: "IJARSCT Research Manuscript Acceptance & LaTeX Report 1", stage: "Stage 1", done: true },
  { label: "Live Google Gemini 1.5 API Prompt Integration & Rate-Limit Backoff", stage: "Stage 2", done: false },
  { label: "Live Cloud PostgreSQL Persistence & Student Authentication", stage: "Stage 2", done: false },
  { label: "End-to-End Usability Testing, WCAG Audit & Production Handover", stage: "Stage 2", done: false },
];

export default function ArchitectureView() {
  return (
    <div className="space-y-6">
      {/* Progress Banner */}
      <div className="rounded-2xl border border-slate-300/80 bg-white/95 p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              System Architecture &amp; Stage 1 Implementation Status
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              B.E. Computer Engineering • HSBPVT&apos;S GOI Faculty of Engineering, Kashti (2026–2027)
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-extrabold text-indigo-600">50% Complete</div>
            <div className="text-xs font-semibold text-slate-500">
              Stage 1 Prototype Verified • Stage 2 Scheduled
            </div>
          </div>
        </div>
        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-1/2 rounded-full bg-indigo-600" />
        </div>
      </div>

      {/* 3-Tier Visual Pipeline */}
      <div className="rounded-2xl border border-slate-300/80 bg-white/95 p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-900">
          Decoupled Three-Tier Serverless Pipeline
        </h3>
        <div className="mt-4 grid grid-cols-1 items-center gap-4 lg:grid-cols-7">
          <div className="rounded-xl border-2 border-slate-300 bg-slate-50 p-4 lg:col-span-2">
            <Monitor className="h-6 w-6 text-indigo-600" />
            <div className="mt-2 text-sm font-bold text-slate-900">Tier 1: Presentation SPA</div>
            <p className="mt-1 text-xs text-slate-600">
              React.js v18, Tailwind CSS, React Flow canvas, OpenDyslexic typography &amp; Web Speech assist.
            </p>
            <span className="mt-2 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
              Active in Stage 1
            </span>
          </div>

          <div className="hidden justify-center lg:flex">
            <ArrowRight className="h-6 w-6 text-slate-400" />
          </div>

          <div className="rounded-xl border-2 border-blue-300 bg-blue-50/70 p-4 lg:col-span-2">
            <Server className="h-6 w-6 text-blue-600" />
            <div className="mt-2 text-sm font-bold text-slate-900">Tier 2: Next.js Middleware</div>
            <p className="mt-1 text-xs text-slate-600">
              Serverless <code>/api/generate-map</code>, 5 MB guard, regex JSON sanitizer &amp; Cᵣ calculator.
            </p>
            <span className="mt-2 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
              Active in Stage 1
            </span>
          </div>

          <div className="hidden justify-center lg:flex">
            <ArrowRight className="h-6 w-6 text-slate-400" />
          </div>

          <div className="space-y-3 lg:col-span-1">
            <div className="rounded-xl border-2 border-amber-300 bg-amber-50 p-3">
              <Cpu className="h-5 w-5 text-amber-600" />
              <div className="mt-1 text-xs font-bold text-slate-900">Gemini 1.5 LLM</div>
              <div className="text-[10px] text-amber-800 font-semibold">Stage 2 Live Hook</div>
            </div>
            <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50 p-3">
              <Database className="h-5 w-5 text-emerald-600" />
              <div className="mt-1 text-xs font-bold text-slate-900">Prisma + SQL</div>
              <div className="text-[10px] text-emerald-800 font-semibold">Schema Ready</div>
            </div>
          </div>
        </div>
      </div>

      {/* Mathematical Model & Milestones */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-300/80 bg-white/95 p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <ShieldCheck className="h-5 w-5 text-indigo-600" />
            Mathematical Model &amp; Privacy Design
          </h3>
          <div className="mt-4 rounded-xl bg-slate-900 p-4 font-mono text-xs text-indigo-200">
            <div>System Tuple: S = &#123;I, O, F, C, S_succ, S_fail&#125;</div>
            <div className="mt-1">Output Graph: G = (V, E), Directed Acyclic Hierarchy</div>
            <div className="mt-1 text-amber-300">
              Compression Ratio: Cr = (1 - Tokens(V_nodes) / Tokens(x_original)) × 100%
            </div>
            <div className="mt-1 text-emerald-300">
              Layout Complexity: O(|V| log |V| + |E|) polynomial heuristic
            </div>
          </div>
          <ul className="mt-4 space-y-2 text-xs text-slate-700">
            <li>• <strong>Stateless Privacy:</strong> Unauthenticated text executes in volatile RAM without server disk storage.</li>
            <li>• <strong>Fault Tolerance:</strong> Rejects empty (HTTP 400), oversized &gt;5 MB (HTTP 413), and malformed payloads (HTTP 422).</li>
            <li>• <strong>Team:</strong> Khade Kajal, Hiwale Priti, Kadam Vaishnavi, Tambe Tejshri (Guide: Prof. Dhumal S.S.).</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-300/80 bg-white/95 p-6 shadow-sm">
          <h3 className="text-base font-bold text-slate-900">
            Stage 1 &amp; Stage 2 Deliverable Checklist
          </h3>
          <ul className="mt-3 space-y-2.5">
            {STAGE_MILESTONES.map((item) => (
              <li key={item.label} className="flex items-start gap-2.5 text-xs">
                {item.done ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                )}
                <span className={item.done ? "text-slate-800" : "text-slate-500"}>
                  <strong className="mr-1.5">[{item.stage}]</strong>
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
"use client";

import React, { useState, type DragEvent } from "react";
import {
  BrainCircuit,
  Sparkles,
  Upload,
  Eye,
  Cloud,
  RotateCcw,
  FileText,
  CheckCircle2,
  Bookmark,
  Sliders,
  Network,
  Code2,
  Download,
  ArrowDownUp,
  ArrowLeftRight,
  Clock,
  Trash2,
  Volume2,
  ShieldCheck,
  Database,
  Zap,
  Layers,
} from "lucide-react";
import HeroSection from "../components/HeroSection";
import MindMapCanvas from "../components/MindMapCanvas";
import AccessibilityLab, {
  type ThemeKey,
  type SpacingKey,
} from "../components/AccessibilityLab";
import ArchitectureView from "../components/ArchitectureView";
import {
  buildPrototypeMindMap,
  type MindMapResponse,
  type LayoutOrientation,
} from "../lib/promptTemplate";

const SAMPLE_TEXTS = {
  photosynthesis:
    "Photosynthesis is the biological process by which green plants convert sunlight into chemical energy. Chlorophyll inside plant leaves absorbs sunlight to power the Light Reactions, which split water molecules, generate ATP, and release oxygen (O2) as a breathable byproduct. Next, the Calvin Cycle uses that chemical energy to fix carbon dioxide into glucose sugar, providing stored energy fuel for plant growth.",
  networks:
    "Computer networks connect multiple computing devices to exchange data reliably across local and global infrastructures. Using the OSI layered model, the Application Layer provides user-facing protocols like HTTP and DNS. The Transport Layer manages end-to-end delivery through TCP reliability and error control, while the Network Layer handles IP addressing and packet routing via routers to find the shortest path across network hops.",
  ml:
    "Machine learning enables computer systems to learn statistical patterns from data without explicit hard-coded rules. Supervised learning trains on labeled datasets to perform classification and prediction, while unsupervised learning discovers hidden clusters in unlabeled data. Deep neural networks stack weighted layers that power modern Transformers and Large Language Models, evaluated carefully on unseen test splits to prevent overfitting.",
};

const THEME_CLASSES: Record<
  ThemeKey,
  { surfaceBg: string; panelBg: string; canvasBg: string }
> = {
  slate: {
    surfaceBg: "bg-slate-50",
    panelBg: "bg-white",
    canvasBg: "bg-slate-100/80",
  },
  cream: {
    surfaceBg: "bg-[#FEFCE8]",
    panelBg: "bg-[#FFFDF5]",
    canvasBg: "bg-[#FEFCE8]",
  },
  mint: {
    surfaceBg: "bg-[#F0FDF4]",
    panelBg: "bg-[#F7FEE7]",
    canvasBg: "bg-[#ECFDF5]",
  },
  peach: {
    surfaceBg: "bg-[#FFF7ED]",
    panelBg: "bg-[#FFFAF5]",
    canvasBg: "bg-[#FFF7ED]",
  },
};

const BENTO_FEATURES = [
  {
    icon: <Zap className="h-5 w-5 text-indigo-600" />,
    title: "Zero-Login Text Ingestion",
    desc: "Paste up to 5,000 words or drop .txt lecture notes straight into the studio with zero signup friction.",
    tag: "Instant Start",
  },
  {
    icon: <Layers className="h-5 w-5 text-sky-600" />,
    title: "Directed Concept Graph G=(V,E)",
    desc: "Transforms dense prose into hierarchical core topics, branches, and leaf details with measurable Cᵣ compression.",
    tag: "Visual-Spatial",
  },
  {
    icon: <Eye className="h-5 w-5 text-emerald-600" />,
    title: "WCAG 2.1 AA Dyslexia Lab",
    desc: "Switch on OpenDyslexic weighted typography, wide letter tracking, and Irlen-safe pastel surfaces in one click.",
    tag: "Inclusive UI",
  },
  {
    icon: <Volume2 className="h-5 w-5 text-amber-600" />,
    title: "Node-Level Voice Read-Aloud",
    desc: "Click any visual concept node to hear its concise explanation spoken aloud using browser speech synthesis.",
    tag: "Multimodal",
  },
  {
    icon: <ShieldCheck className="h-5 w-5 text-purple-600" />,
    title: "Stateless RAM Privacy",
    desc: "Unauthenticated student text is processed transiently in serverless memory without writing files to disk.",
    tag: "Privacy First",
  },
  {
    icon: <Database className="h-5 w-5 text-rose-600" />,
    title: "Prisma + Cloud SQL Blueprint",
    desc: "Relational PostgreSQL schema (User, MindMap, AccessibilityPref) architected for Stage 2 cloud sync.",
    tag: "Stage 2 Ready",
  },
];

type ActiveTab = "studio" | "library" | "accessibility" | "architecture";

interface SavedSessionMap {
  id: string;
  createdAt: string;
  sourceText: string;
  graph: MindMapResponse;
}

const INITIAL_GRAPH = buildPrototypeMindMap(
  SAMPLE_TEXTS.photosynthesis,
  "vertical",
  14
);

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("studio");
  const [inputText, setInputText] = useState<string>(SAMPLE_TEXTS.photosynthesis);
  const [layout, setLayout] = useState<LayoutOrientation>("vertical");
  const [dyslexicFont, setDyslexicFont] = useState<boolean>(false);
  const [theme, setTheme] = useState<ThemeKey>("slate");
  const [spacing, setSpacing] = useState<SpacingKey>("normal");
  const [fontSize, setFontSize] = useState<number>(15);

  const [loading, setLoading] = useState<boolean>(false);
  const [pipelineStep, setPipelineStep] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [showJson, setShowJson] = useState<boolean>(false);
  const [saveToast, setSaveToast] = useState<string | null>(null);
  const [graphData, setGraphData] = useState<MindMapResponse | null>(INITIAL_GRAPH);
  const [savedMaps, setSavedMaps] = useState<SavedSessionMap[]>([]);

  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
  const activeTheme = THEME_CLASSES[theme];
  const spacingClass = `spacing-${spacing}`;

  const scrollToWorkspace = (targetTab: ActiveTab) => {
    setActiveTab(targetTab);
    const el = document.getElementById("workspace");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleToggleDyslexic = () => {
    setDyslexicFont((prev) => {
      const next = !prev;
      if (next) {
        setTheme("cream");
        setSpacing("relaxed");
      } else {
        setTheme("slate");
        setSpacing("normal");
      }
      return next;
    });
  };

  const handleGenerate = async (
    textOverride?: string,
    layoutOverride?: LayoutOrientation
  ) => {
    const payloadText = textOverride ?? inputText;
    const targetLayout = layoutOverride ?? layout;
    setError(null);
    setSaveToast(null);
    setLoading(true);
    setPipelineStep("Sanitizing text & validating payload...");

    try {
      await new Promise((r) => setTimeout(r, 180));
      setPipelineStep("Extracting hierarchical concepts G=(V,E)...");

      const res = await fetch("/api/generate-map", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: payloadText, layout: targetLayout }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to generate mind map.");
        return;
      }

      setPipelineStep("Computing 2D graph layout & Cᵣ metrics...");
      await new Promise((r) => setTimeout(r, 140));
      setGraphData(data as MindMapResponse);
    } catch {
      setError("Network error while contacting serverless API.");
    } finally {
      setLoading(false);
      setPipelineStep("");
    }
  };

  const handleSwitchLayout = (nextLayout: LayoutOrientation) => {
    setLayout(nextLayout);
    if (graphData) {
      void handleGenerate(inputText, nextLayout);
    }
  };

  const handleSaveToSession = () => {
    if (!graphData) return;
    const entry: SavedSessionMap = {
      id: `map-${savedMaps.length + 1}-${graphData.metadata.nodeTokens}`,
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      sourceText: inputText,
      graph: graphData,
    };
    setSavedMaps((prev) => [entry, ...prev]);
    setSaveToast(
      "Saved to session library! Permanent Cloud PostgreSQL sync via Prisma activates in Stage 2."
    );
  };

  const handleExportJson = () => {
    if (!graphData) return;
    const blob = new Blob([JSON.stringify(graphData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dyslexisolve-${graphData.metadata.title
      .toLowerCase()
      .replace(/\s+/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDrop = async (e: DragEvent<HTMLTextAreaElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("text/")) {
      const content = await file.text();
      setInputText(content);
    }
  };

  const workspaceTabs: {
    id: ActiveTab;
    label: string;
    icon: React.ReactNode;
    badge?: string;
  }[] = [
    { id: "studio", label: "Mind Map Studio", icon: <Sparkles className="h-4 w-4" /> },
    {
      id: "library",
      label: "Saved Library",
      icon: <Bookmark className="h-4 w-4" />,
      badge: savedMaps.length > 0 ? String(savedMaps.length) : undefined,
    },
    { id: "accessibility", label: "Accessibility Lab", icon: <Sliders className="h-4 w-4" /> },
    {
      id: "architecture",
      label: "Architecture & Roadmap",
      icon: <Network className="h-4 w-4" />,
      badge: "50%",
    },
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${activeTheme.surfaceBg} ${
        dyslexicFont ? "font-dyslexic" : ""
      } ${spacingClass}`}
      style={{ fontSize: `${fontSize}px` }}
    >
      {/* Glassmorphic Enterprise Navbar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#060913]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 text-white shadow-lg shadow-indigo-500/30">
              <BrainCircuit className="h-5 w-5" />
            </div>
            <div>
              <span className="text-base font-extrabold tracking-tight text-white">
                Dyslexi<span className="text-sky-400">Solve</span>
              </span>
              <span className="ml-2 hidden rounded-md border border-indigo-400/30 bg-indigo-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-200 sm:inline-block">
                v1.0-stage1
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-semibold text-slate-300 md:flex">
            <a href="#features" className="transition hover:text-white">
              Capabilities
            </a>
            <button
              type="button"
              onClick={() => scrollToWorkspace("studio")}
              className="transition hover:text-white"
            >
              Live Studio
            </button>
            <button
              type="button"
              onClick={() => scrollToWorkspace("accessibility")}
              className="transition hover:text-white"
            >
              WCAG Lab
            </button>
            <button
              type="button"
              onClick={() => scrollToWorkspace("architecture")}
              className="transition hover:text-white"
            >
              Architecture
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleToggleDyslexic}
              className={`hidden items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition sm:inline-flex ${
                dyslexicFont
                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                  : "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Dyslexia Mode: {dyslexicFont ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={() => scrollToWorkspace("studio")}
              className="rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-indigo-50"
            >
              Open Studio
            </button>
          </div>
        </div>
      </header>

      {/* Full-Viewport Animated Hero */}
      <HeroSection
        onLaunchStudio={() => scrollToWorkspace("studio")}
        onExploreArchitecture={() => scrollToWorkspace("architecture")}
        dyslexicFont={dyslexicFont}
        onToggleDyslexic={handleToggleDyslexic}
      />

      {/* Enterprise Bento Capabilities Section */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-16">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-600">
            Engineered for Neurodivergent Comprehension
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Everything needed to convert linear fatigue into visual clarity
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENTO_FEATURES.map((feat) => (
            <div
              key={feat.title}
              className="group rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 transition group-hover:bg-indigo-50">
                  {feat.icon}
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-600">
                  {feat.tag}
                </span>
              </div>
              <h3 className="mt-4 text-sm font-extrabold text-slate-900">
                {feat.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Framed Full-Stack Interactive SaaS Workspace */}
      <section id="workspace" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="overflow-hidden rounded-3xl border border-slate-300/90 bg-white shadow-2xl shadow-slate-900/10">
          {/* App Window Top Chrome & Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-900 px-5 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-1.5 sm:flex">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>

              <div className="flex flex-wrap items-center gap-1">
                {workspaceTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                      activeTab === tab.id
                        ? "bg-indigo-600 text-white shadow-md"
                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                    {tab.badge && (
                      <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Reading Theme Switcher */}
            <div className="flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 p-1">
              {(["slate", "cream", "mint", "peach"] as ThemeKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTheme(key)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold capitalize transition ${
                    theme === key
                      ? "bg-white text-slate-900"
                      : "text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          {/* Workspace Active Tab Body */}
          <div className={`p-5 lg:p-6 ${activeTheme.surfaceBg}`}>
            {activeTab === "studio" && (
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
                {/* Left Input Panel */}
                <div
                  className={`flex flex-col gap-4 rounded-2xl border border-slate-200 p-5 shadow-sm xl:col-span-5 ${activeTheme.panelBg}`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                      <FileText className="h-4 w-4 text-indigo-600" />
                      Study Text Ingestion
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                        wordCount > 5000
                          ? "bg-red-100 text-red-700"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {wordCount} / 5,000 words
                    </span>
                  </div>

                  {/* Quick Sample Presets */}
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setInputText(SAMPLE_TEXTS.photosynthesis);
                        void handleGenerate(SAMPLE_TEXTS.photosynthesis);
                      }}
                      className="rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-900 transition hover:bg-amber-100"
                    >
                      Biology: Photosynthesis
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInputText(SAMPLE_TEXTS.networks);
                        void handleGenerate(SAMPLE_TEXTS.networks);
                      }}
                      className="rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1 text-[11px] font-bold text-sky-900 transition hover:bg-sky-100"
                    >
                      CS: OSI Networks
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInputText(SAMPLE_TEXTS.ml);
                        void handleGenerate(SAMPLE_TEXTS.ml);
                      }}
                      className="rounded-lg border border-purple-300 bg-purple-50 px-2.5 py-1 text-[11px] font-bold text-purple-900 transition hover:bg-purple-100"
                    >
                      AI: Machine Learning
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setInputText("");
                        setGraphData(null);
                        setError(null);
                      }}
                      className="ml-auto inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Clear
                    </button>
                  </div>

                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onDrop={handleDrop}
                    onDragOver={(e) => e.preventDefault()}
                    rows={12}
                    placeholder="Paste dense textbook paragraphs here, or drag and drop a .txt file..."
                    className="w-full rounded-xl border-2 border-slate-200 bg-white p-3.5 text-sm text-slate-900 transition focus:border-indigo-500 focus:outline-none"
                  />

                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <Upload className="h-3.5 w-3.5" />
                    Drag &amp; drop <code>.txt</code> files • Stateless in-memory privacy
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-800">
                      {error}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => void handleGenerate()}
                    disabled={loading}
                    className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 transition hover:brightness-110 disabled:opacity-60"
                  >
                    <Sparkles className="h-4 w-4" />
                    {loading ? pipelineStep || "Processing..." : "Generate Visual Mind Map"}
                  </button>
                </div>

                {/* Right Interactive Canvas Panel */}
                <div
                  className={`flex flex-col gap-4 rounded-2xl border border-slate-200 p-5 shadow-sm xl:col-span-7 ${activeTheme.panelBg}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900">
                        Interactive Mind Map Canvas
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Powered by React Flow • Drag, zoom, click nodes, or add study notes
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <div className="flex rounded-lg border border-slate-300 bg-white p-0.5">
                        <button
                          type="button"
                          onClick={() => handleSwitchLayout("vertical")}
                          className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-bold ${
                            layout === "vertical"
                              ? "bg-slate-900 text-white"
                              : "text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          <ArrowDownUp className="h-3 w-3" />
                          Top-Down
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSwitchLayout("horizontal")}
                          className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-bold ${
                            layout === "horizontal"
                              ? "bg-slate-900 text-white"
                              : "text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          <ArrowLeftRight className="h-3 w-3" />
                          Left-Right
                        </button>
                      </div>

                      {graphData && (
                        <>
                          <button
                            type="button"
                            onClick={() => setShowJson((prev) => !prev)}
                            className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition ${
                              showJson
                                ? "border-indigo-600 bg-indigo-50 text-indigo-800"
                                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                            }`}
                          >
                            <Code2 className="h-3.5 w-3.5" />
                            JSON
                          </button>
                          <button
                            type="button"
                            onClick={handleExportJson}
                            className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Export
                          </button>
                          <button
                            type="button"
                            onClick={handleSaveToSession}
                            className="flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm hover:bg-emerald-700"
                          >
                            <Cloud className="h-3.5 w-3.5" />
                            Save
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Live Mathematical Metrics Strip */}
                  {graphData && (
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                          Compression (Cᵣ)
                        </div>
                        <div className="font-mono text-lg font-extrabold text-indigo-950">
                          {graphData.metadata.compressionRatio}%
                        </div>
                      </div>
                      <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
                          Tokens Reduced
                        </div>
                        <div className="font-mono text-lg font-extrabold text-amber-950">
                          {graphData.metadata.sourceTokens}→{graphData.metadata.nodeTokens}
                        </div>
                      </div>
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                          Graph Topology
                        </div>
                        <div className="font-mono text-lg font-extrabold text-emerald-950">
                          {graphData.metadata.nodeCount}V / {graphData.metadata.edgeCount}E
                        </div>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                          API Latency
                        </div>
                        <div className="font-mono text-lg font-extrabold text-slate-900">
                          {graphData.metadata.latencyMs} ms
                        </div>
                      </div>
                    </div>
                  )}

                  {saveToast && (
                    <div className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-900">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{saveToast}</span>
                    </div>
                  )}

                  {showJson && graphData && (
                    <div className="max-h-56 overflow-auto rounded-xl border border-slate-700 bg-slate-950 p-4 font-mono text-[11px] text-emerald-300">
                      <pre>{JSON.stringify(graphData, null, 2)}</pre>
                    </div>
                  )}

                  {graphData ? (
                    <MindMapCanvas
                      initialNodes={graphData.nodes}
                      initialEdges={graphData.edges}
                      layout={layout}
                      dyslexicFont={dyslexicFont}
                      canvasBgClass={activeTheme.canvasBg}
                    />
                  ) : (
                    <div className="flex h-[520px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white/70 p-8 text-center">
                      <BrainCircuit className="h-12 w-12 text-indigo-400" />
                      <h4 className="mt-3 text-base font-bold text-slate-900">
                        Paste study text to generate a mind map
                      </h4>
                      <p className="mt-1 max-w-md text-xs text-slate-600">
                        Select any sample topic on the left or paste your own textbook chapter.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "library" && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      Saved Study Maps (Session Library)
                    </h3>
                    <p className="text-xs text-slate-600">
                      Reload mind maps saved in this session. Cloud PostgreSQL persistence via{" "}
                      <code>prisma/schema.prisma</code> connects in Stage 2.
                    </p>
                  </div>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                    Prisma Cloud Sync: Stage 2
                  </span>
                </div>

                {savedMaps.length === 0 ? (
                  <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white/80 p-12 text-center">
                    <Bookmark className="mx-auto h-10 w-10 text-slate-400" />
                    <p className="mt-3 text-sm font-bold text-slate-800">
                      No saved maps in this session yet
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Click <strong>Save</strong> inside the Mind Map Studio to bookmark a study map here.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {savedMaps.map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-indigo-800">
                              Cᵣ {item.graph.metadata.compressionRatio}%
                            </span>
                            <span className="flex items-center gap-1 text-[11px] text-slate-500">
                              <Clock className="h-3 w-3" />
                              {item.createdAt}
                            </span>
                          </div>
                          <h4 className="mt-2.5 text-base font-bold text-slate-900">
                            {item.graph.metadata.title}
                          </h4>
                          <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                            {item.sourceText}
                          </p>
                        </div>
                        <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
                          <button
                            type="button"
                            onClick={() => {
                              setInputText(item.sourceText);
                              setGraphData(item.graph);
                              setLayout(item.graph.layout);
                              setActiveTab("studio");
                            }}
                            className="flex-1 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white hover:bg-indigo-700"
                          >
                            Open in Studio
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setSavedMaps((prev) => prev.filter((m) => m.id !== item.id))
                            }
                            className="rounded-xl border border-slate-300 p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                            aria-label="Delete map"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "accessibility" && (
              <AccessibilityLab
                dyslexicFont={dyslexicFont}
                setDyslexicFont={setDyslexicFont}
                theme={theme}
                setTheme={setTheme}
                spacing={spacing}
                setSpacing={setSpacing}
                fontSize={fontSize}
                setFontSize={setFontSize}
              />
            )}

            {activeTab === "architecture" && <ArchitectureView />}
          </div>
        </div>
      </section>

      {/* Enterprise Academic Footer */}
      <footer className="border-t border-slate-200 bg-[#060913] text-slate-300">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <BrainCircuit className="h-4 w-4" />
              </div>
              <span className="text-base font-extrabold text-white">
                Dyslexi<span className="text-sky-400">Solve</span>
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              An AI-powered visual learning platform engineered to bridge the reading comprehension gap for neurodivergent and dyslexic students.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Core Engineering Stack
            </h4>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-400">
              <li>Frontend: React.js, Next.js App Router, Tailwind CSS</li>
              <li>Visualization: React Flow Interactive Directed Graphs</li>
              <li>AI &amp; Data: Google Gemini 1.5 LLM (Stage 2), Prisma ORM</li>
              <li>Accessibility: WCAG 2.1 AA, OpenDyslexic, Web Speech API</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Academic Project Team (SPPU 2026–2027)
            </h4>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Department of Computer Engineering, HSBPVT&apos;S GOI Faculty of Engineering, Kashti.
              <br />
              <strong className="text-slate-200">Team:</strong> Khade Kajal, Hiwale Priti, Kadam Vaishnavi, Tambe Tejshri
              <br />
              <strong className="text-slate-200">Guide:</strong> Prof. Dhumal S.S.
            </p>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-[11px] text-slate-500">
          © 2026–2027 DyslexiSolve • B.E. Computer Engineering (Stage 1 Verified Prototype)
        </div>
      </footer>
    </div>
  );
}
"use client";

import React, { useEffect, useState } from "react";
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  Handle,
  Position,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Volume2, X, Layers } from "lucide-react";
import type {
  MindMapNodePayload,
  MindMapEdgePayload,
  LayoutOrientation,
} from "../lib/promptTemplate";

type ConceptNodeData = {
  label: string;
  summary: string;
  details: string;
  level: "root" | "branch" | "leaf";
  dyslexicFont?: boolean;
  layout?: LayoutOrientation;
};

type ConceptNode = Node<ConceptNodeData, "concept">;

const LEVEL_STYLES: Record<
  "root" | "branch" | "leaf",
  { box: string; badge: string; tag: string }
> = {
  root: {
    box: "bg-indigo-50 border-indigo-500 text-slate-900 shadow-md ring-2 ring-indigo-200/70",
    badge: "bg-indigo-600 text-white",
    tag: "Core Topic",
  },
  branch: {
    box: "bg-amber-50 border-amber-500 text-slate-900 shadow-sm",
    badge: "bg-amber-500 text-white",
    tag: "Key Concept",
  },
  leaf: {
    box: "bg-emerald-50 border-emerald-500 text-slate-800 shadow-sm",
    badge: "bg-emerald-600 text-white",
    tag: "Detail",
  },
};

function ConceptNodeComponent({ data, selected }: NodeProps<ConceptNode>) {
  const style = LEVEL_STYLES[data.level] ?? LEVEL_STYLES.branch;
  const isHorizontal = data.layout === "horizontal";

  return (
    <div
      className={`min-w-[200px] max-w-[245px] rounded-2xl border-2 px-4 py-3 transition-all cursor-pointer ${
        style.box
      } ${selected ? "scale-[1.03] ring-4 ring-indigo-400/50" : "hover:shadow-lg"} ${
        data.dyslexicFont ? "font-dyslexic" : ""
      }`}
    >
      <Handle
        type="target"
        position={isHorizontal ? Position.Left : Position.Top}
        className="!bg-slate-600 !w-2.5 !h-2.5"
      />
      <span
        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${style.badge}`}
      >
        {style.tag}
      </span>
      <div className="mt-1.5 text-sm font-bold leading-snug">{data.label}</div>
      <div className="mt-1 text-xs text-slate-700 leading-relaxed">{data.summary}</div>
      <Handle
        type="source"
        position={isHorizontal ? Position.Right : Position.Bottom}
        className="!bg-slate-600 !w-2.5 !h-2.5"
      />
    </div>
  );
}

const nodeTypes = { concept: ConceptNodeComponent };

interface MindMapCanvasProps {
  initialNodes: MindMapNodePayload[];
  initialEdges: MindMapEdgePayload[];
  layout: LayoutOrientation;
  dyslexicFont: boolean;
  canvasBgClass: string;
}

export default function MindMapCanvas({
  initialNodes,
  initialEdges,
  layout,
  dyslexicFont,
  canvasBgClass,
}: MindMapCanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState<ConceptNode>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [selectedNode, setSelectedNode] = useState<ConceptNodeData | null>(null);

  useEffect(() => {
    setNodes(
      initialNodes.map((n) => ({
        ...n,
        data: { ...n.data, dyslexicFont, layout },
      }))
    );
    setEdges(
      initialEdges.map((e) => ({
        ...e,
        type: "smoothstep",
        style: { stroke: "#475569", strokeWidth: 2 },
        labelStyle: { fill: "#0f172a", fontWeight: 600, fontSize: 11 },
        labelBgStyle: { fill: "#ffffff", fillOpacity: 0.9 },
        labelBgPadding: [6, 3] as [number, number],
        labelBgBorderRadius: 6,
      }))
    );
  }, [initialNodes, initialEdges, dyslexicFont, layout, setNodes, setEdges]);

  const speakNode = (nodeData: ConceptNodeData) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `${nodeData.label}. ${nodeData.details}`
    );
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="relative">
      <div
        className={`h-[540px] w-full rounded-2xl border border-slate-300/90 overflow-hidden shadow-inner ${canvasBgClass}`}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={(_, node) => setSelectedNode(node.data)}
          onPaneClick={() => setSelectedNode(null)}
          fitView
          fitViewOptions={{ padding: 0.22 }}
        >
          <Background variant={BackgroundVariant.Dots} gap={20} size={1.2} color="#cbd5e1" />
          <Controls />
          <MiniMap
            nodeColor={(node) => {
              const level = (node.data as ConceptNodeData)?.level;
              if (level === "root") return "#4f46e5";
              if (level === "branch") return "#f59e0b";
              return "#10b981";
            }}
            maskColor="rgba(248, 250, 252, 0.72)"
          />
        </ReactFlow>
      </div>

      {/* Floating Concept Detail Inspector (appears when student clicks any node) */}
      {selectedNode ? (
        <div className="mt-3 flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-indigo-200 bg-white p-4 shadow-sm">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-indigo-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                Selected Node Inspector • {selectedNode.level}
              </span>
            </div>
            <h3 className="mt-1 text-base font-bold text-slate-900">
              {selectedNode.label}
            </h3>
            <p className="mt-1 text-sm text-slate-700">{selectedNode.details}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => speakNode(selectedNode)}
              className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              <Volume2 className="h-4 w-4" />
              Read Aloud
            </button>
            <button
              type="button"
              onClick={() => setSelectedNode(null)}
              className="rounded-xl border border-slate-300 p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Close inspector"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <p className="mt-2.5 text-center text-xs text-slate-500">
          Tip: Click any node to open its full explanation and audio read-aloud, or drag nodes to reorganize spatially.
        </p>
      )}
    </div>
  );
}
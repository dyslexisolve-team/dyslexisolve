export type LayoutOrientation = "vertical" | "horizontal";

export interface MindMapNodePayload {
  id: string;
  type: "concept";
  data: {
    label: string;
    summary: string;
    details: string;
    level: "root" | "branch" | "leaf";
  };
  position: { x: number; y: number };
}

export interface MindMapEdgePayload {
  id: string;
  source: string;
  target: string;
  label?: string;
  animated?: boolean;
}

export interface MindMapResponse {
  mode: "stage1-prototype";
  layout: LayoutOrientation;
  metadata: {
    title: string;
    sourceTokens: number;
    nodeTokens: number;
    compressionRatio: number;
    nodeCount: number;
    edgeCount: number;
    latencyMs: number;
    estimatedReadMinutes: number;
  };
  nodes: MindMapNodePayload[];
  edges: MindMapEdgePayload[];
}

export const GEMINI_SYSTEM_PROMPT = `
You are an assistive educational AI for students with dyslexia.
Convert the provided academic text into a clean, hierarchical Mind Map.
Return STRICTLY valid JSON (no Markdown fences, no commentary) matching:
{
  "nodes": [{ "id": "node-1", "data": { "label": "Short Concept", "summary": "Max 8 words", "details": "1-2 simple sentences", "level": "root|branch|leaf" } }],
  "edges": [{ "id": "e1-2", "source": "node-1", "target": "node-2", "label": "relation" }]
}
Keep labels concise (2-4 words) and limit output to 6-14 nodes to avoid visual crowding.
`.trim();

export function sanitizeLlmJson(raw: string): string {
  return raw
    .replace(/^\s*```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/i, "")
    .trim();
}

export function countTokens(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

export function calculateCompressionRatio(
  sourceTokens: number,
  nodeTokens: number
): number {
  if (sourceTokens <= 0) return 0;
  const ratio = (1 - nodeTokens / sourceTokens) * 100;
  return Math.max(0, Math.min(99.9, Number(ratio.toFixed(1))));
}

function positionNodes(
  rawNodes: Omit<MindMapNodePayload, "position">[],
  layout: LayoutOrientation
): MindMapNodePayload[] {
  const roots = rawNodes.filter((n) => n.data.level === "root");
  const branches = rawNodes.filter((n) => n.data.level === "branch");
  const leaves = rawNodes.filter((n) => n.data.level === "leaf");

  const positioned: MindMapNodePayload[] = [];

  if (layout === "vertical") {
    roots.forEach((n) => positioned.push({ ...n, position: { x: 320, y: 20 } }));
    branches.forEach((n, i) => {
      const startX = branches.length === 3 ? 30 : 120;
      positioned.push({ ...n, position: { x: startX + i * 285, y: 180 } });
    });
    leaves.forEach((n, i) => {
      const spacing = leaves.length <= 2 ? 320 : 250;
      const startX = leaves.length <= 2 ? 150 : 60;
      positioned.push({ ...n, position: { x: startX + i * spacing, y: 350 } });
    });
  } else {
    roots.forEach((n) => positioned.push({ ...n, position: { x: 20, y: 185 } }));
    branches.forEach((n, i) => {
      positioned.push({ ...n, position: { x: 310, y: 30 + i * 155 } });
    });
    leaves.forEach((n, i) => {
      positioned.push({ ...n, position: { x: 620, y: 70 + i * 165 } });
    });
  }

  return positioned;
}

export function buildPrototypeMindMap(
  rawText: string,
  layout: LayoutOrientation = "vertical",
  latencyMs = 12
): MindMapResponse {
  const cleanText = rawText.replace(/\s+/g, " ").trim();
  const lower = cleanText.toLowerCase();

  // Sample 1: Photosynthesis
  if (lower.includes("photosynthesis") && lower.includes("chlorophyll")) {
    const rawNodes: Omit<MindMapNodePayload, "position">[] = [
      {
        id: "node-1",
        type: "concept",
        data: {
          label: "Photosynthesis",
          summary: "Converts sunlight into chemical energy",
          details:
            "The core biological process where green plants use light energy, water, and carbon dioxide to build sugar fuel.",
          level: "root",
        },
      },
      {
        id: "node-2",
        type: "concept",
        data: {
          label: "Chlorophyll",
          summary: "Green pigment absorbing sunlight",
          details:
            "Located inside leaf chloroplasts, chlorophyll captures red and blue wavelengths of light to kick-start energy conversion.",
          level: "branch",
        },
      },
      {
        id: "node-3",
        type: "concept",
        data: {
          label: "Light Reactions",
          summary: "Splits water & generates ATP",
          details:
            "Occurs in the thylakoid membranes. Water molecules split to release oxygen while creating ATP and NADPH energy carriers.",
          level: "branch",
        },
      },
      {
        id: "node-4",
        type: "concept",
        data: {
          label: "Calvin Cycle",
          summary: "Fixes CO2 into glucose sugar",
          details:
            "Light-independent stage taking place in the stroma. Uses ATP to turn carbon dioxide gas into usable glucose.",
          level: "branch",
        },
      },
      {
        id: "node-5",
        type: "concept",
        data: {
          label: "Oxygen (O2)",
          summary: "Released as breathable byproduct",
          details:
            "Exited through leaf stomata into the atmosphere, supporting respiration for animals and humans.",
          level: "leaf",
        },
      },
      {
        id: "node-6",
        type: "concept",
        data: {
          label: "Glucose Fuel",
          summary: "Stored energy for plant growth",
          details:
            "Simple carbohydrate sugar stored as starch or burned during cellular respiration to grow roots, stems, and leaves.",
          level: "leaf",
        },
      },
    ];

    const edges: MindMapEdgePayload[] = [
      { id: "e1-2", source: "node-1", target: "node-2", label: "requires", animated: true },
      { id: "e1-3", source: "node-1", target: "node-3", label: "stage 1", animated: true },
      { id: "e1-4", source: "node-1", target: "node-4", label: "stage 2", animated: true },
      { id: "e3-5", source: "node-3", target: "node-5", label: "releases" },
      { id: "e4-6", source: "node-4", target: "node-6", label: "produces" },
    ];

    return attachMetadata("Photosynthesis Process", cleanText, positionNodes(rawNodes, layout), edges, layout, latencyMs);
  }

  // Sample 2: Computer Networks / OSI
  if (lower.includes("osi") || lower.includes("computer network")) {
    const rawNodes: Omit<MindMapNodePayload, "position">[] = [
      {
        id: "node-1",
        type: "concept",
        data: {
          label: "Computer Networks",
          summary: "Interconnected nodes exchanging data",
          details:
            "Layered communication framework allowing distributed computers to transmit packets reliably across local and global links.",
          level: "root",
        },
      },
      {
        id: "node-2",
        type: "concept",
        data: {
          label: "Application Layer",
          summary: "HTTP, DNS & user interfaces",
          details:
            "Layer 7 of the OSI stack where browsers, email clients, and APIs interact directly with end users.",
          level: "branch",
        },
      },
      {
        id: "node-3",
        type: "concept",
        data: {
          label: "Transport Layer",
          summary: "TCP reliability & UDP speed",
          details:
            "Manages end-to-end segmentation, flow control, and ordered packet delivery between host applications.",
          level: "branch",
        },
      },
      {
        id: "node-4",
        type: "concept",
        data: {
          label: "Network Layer",
          summary: "IP addressing & packet routing",
          details:
            "Assigns logical IP addresses and determines optimal forwarding paths across multiple intermediate networks.",
          level: "branch",
        },
      },
      {
        id: "node-5",
        type: "concept",
        data: {
          label: "Error Control",
          summary: "Retransmits lost TCP packets",
          details:
            "Uses sequence numbers and acknowledgments (ACKs) so corrupted or dropped data segments are recovered automatically.",
          level: "leaf",
        },
      },
      {
        id: "node-6",
        type: "concept",
        data: {
          label: "Routers & Paths",
          summary: "Finds shortest path across hops",
          details:
            "Network routers inspect destination IP headers and consult routing tables to forward packets hop-by-hop.",
          level: "leaf",
        },
      },
    ];

    const edges: MindMapEdgePayload[] = [
      { id: "e1-2", source: "node-1", target: "node-2", label: "top layer", animated: true },
      { id: "e1-3", source: "node-1", target: "node-3", label: "delivery", animated: true },
      { id: "e1-4", source: "node-1", target: "node-4", label: "routing", animated: true },
      { id: "e3-5", source: "node-3", target: "node-5", label: "ensures" },
      { id: "e4-6", source: "node-4", target: "node-6", label: "uses" },
    ];

    return attachMetadata("Computer Networks (OSI)", cleanText, positionNodes(rawNodes, layout), edges, layout, latencyMs);
  }

  // Sample 3: Machine Learning / AI
  if (lower.includes("machine learning") || lower.includes("neural network")) {
    const rawNodes: Omit<MindMapNodePayload, "position">[] = [
      {
        id: "node-1",
        type: "concept",
        data: {
          label: "Machine Learning",
          summary: "Algorithms learning from data patterns",
          details:
            "A core branch of Artificial Intelligence where mathematical models improve performance through training examples rather than hard-coded rules.",
          level: "root",
        },
      },
      {
        id: "node-2",
        type: "concept",
        data: {
          label: "Supervised Learning",
          summary: "Trains using labeled examples",
          details:
            "Models map input features to known target labels, powering classification (spam detection) and regression (price prediction).",
          level: "branch",
        },
      },
      {
        id: "node-3",
        type: "concept",
        data: {
          label: "Unsupervised Learning",
          summary: "Finds hidden structure without labels",
          details:
            "Discovers natural clusters, anomalies, and compressed representations inside raw unlabeled datasets.",
          level: "branch",
        },
      },
      {
        id: "node-4",
        type: "concept",
        data: {
          label: "Neural Networks",
          summary: "Layered weights mimicking neurons",
          details:
            "Deep multi-layer architectures trained via backpropagation to solve vision, speech, and natural language tasks.",
          level: "branch",
        },
      },
      {
        id: "node-5",
        type: "concept",
        data: {
          label: "Model Evaluation",
          summary: "Measures accuracy on unseen data",
          details:
            "Splitting data into training and testing sets prevents overfitting and ensures real-world generalization.",
          level: "leaf",
        },
      },
      {
        id: "node-6",
        type: "concept",
        data: {
          label: "Transformers & LLMs",
          summary: "Attention-based language models",
          details:
            "Modern self-attention neural networks (like Google Gemini) capable of summarizing and structuring long academic text.",
          level: "leaf",
        },
      },
    ];

    const edges: MindMapEdgePayload[] = [
      { id: "e1-2", source: "node-1", target: "node-2", label: "paradigm", animated: true },
      { id: "e1-3", source: "node-1", target: "node-3", label: "paradigm", animated: true },
      { id: "e1-4", source: "node-1", target: "node-4", label: "deep learning", animated: true },
      { id: "e2-5", source: "node-2", target: "node-5", label: "validated by" },
      { id: "e4-6", source: "node-4", target: "node-6", label: "powers" },
    ];

    return attachMetadata("Machine Learning Foundations", cleanText, positionNodes(rawNodes, layout), edges, layout, latencyMs);
  }

  // Dynamic fallback for ANY custom pasted text
  const sentences = cleanText
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 10);

  const rootTitle =
    (sentences[0] || cleanText)
      .replace(/[^a-zA-Z0-9\s-]/g, "")
      .split(/\s+/)
      .slice(0, 3)
      .join(" ") || "Core Topic";

  const rawNodes: Omit<MindMapNodePayload, "position">[] = [
    {
      id: "node-1",
      type: "concept",
      data: {
        label: rootTitle,
        summary: "Main theme extracted from input",
        details: sentences[0] || cleanText.slice(0, 160),
        level: "root",
      },
    },
  ];

  const edges: MindMapEdgePayload[] = [];
  const chosen = (sentences.length > 0 ? sentences : [cleanText]).slice(0, 5);

  chosen.forEach((sentence, idx) => {
    const words = sentence.replace(/[^a-zA-Z0-9\s-]/g, "").split(/\s+/).filter(Boolean);
    const label = words.slice(0, 3).join(" ") || `Concept ${idx + 1}`;
    const summary = words.slice(0, 7).join(" ") + (words.length > 7 ? "..." : "");
    const isBranch = idx < 3;
    const nodeId = `node-${idx + 2}`;

    rawNodes.push({
      id: nodeId,
      type: "concept",
      data: {
        label,
        summary,
        details: sentence,
        level: isBranch ? "branch" : "leaf",
      },
    });

    const parentId = isBranch ? "node-1" : `node-${(idx % 3) + 2}`;
    edges.push({
      id: `e-${parentId}-${nodeId}`,
      source: parentId,
      target: nodeId,
      label: isBranch ? "key idea" : "detail",
      animated: isBranch,
    });
  });

  return attachMetadata(rootTitle, cleanText, positionNodes(rawNodes, layout), edges, layout, latencyMs);
}

function attachMetadata(
  title: string,
  sourceText: string,
  nodes: MindMapNodePayload[],
  edges: MindMapEdgePayload[],
  layout: LayoutOrientation,
  latencyMs: number
): MindMapResponse {
  const sourceTokens = countTokens(sourceText);
  const nodeTokens = nodes.reduce(
    (sum, node) => sum + countTokens(node.data.label) + countTokens(node.data.summary),
    0
  );

  return {
    mode: "stage1-prototype",
    layout,
    metadata: {
      title,
      sourceTokens,
      nodeTokens,
      compressionRatio: calculateCompressionRatio(sourceTokens, nodeTokens),
      nodeCount: nodes.length,
      edgeCount: edges.length,
      latencyMs,
      estimatedReadMinutes: Math.max(1, Math.round(sourceTokens / 130)),
    },
    nodes,
    edges,
  };
}
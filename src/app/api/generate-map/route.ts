import { NextResponse } from "next/server";
import {
  buildPrototypeMindMap,
  countTokens,
  type LayoutOrientation,
} from "../../../lib/promptTemplate";

const MAX_BYTES = 5 * 1024 * 1024;
const MAX_WORDS = 5000;

export async function POST(request: Request) {
  const startedAt = performance.now();

  try {
    const rawBody = await request.text();

    if (Buffer.byteLength(rawBody, "utf8") > MAX_BYTES) {
      return NextResponse.json(
        { error: "Payload exceeds the 5 MB maximum limit." },
        { status: 413 }
      );
    }

    const parsed = JSON.parse(rawBody) as {
      text?: string;
      layout?: LayoutOrientation;
    };

    const text = typeof parsed.text === "string" ? parsed.text.trim() : "";
    const layout: LayoutOrientation =
      parsed.layout === "horizontal" ? "horizontal" : "vertical";

    if (!text) {
      return NextResponse.json(
        { error: "Please paste or drop educational text before generating a map." },
        { status: 400 }
      );
    }

    if (countTokens(text) > MAX_WORDS) {
      return NextResponse.json(
        { error: "Input exceeds 5,000 words. Please split into smaller sections." },
        { status: 413 }
      );
    }

    const latencyMs = Math.max(1, Math.round(performance.now() - startedAt));
    const graphPayload = buildPrototypeMindMap(text, layout, latencyMs);

    return NextResponse.json(graphPayload, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Unable to parse request payload. Please try again." },
      { status: 422 }
    );
  }
}
// Copilot Prompt: Build a Next.js route handler that proxies health-text analysis to an external LLM.
import { NextResponse } from "next/server";
import type { AnalysisResult } from "@/app/types/analysis";

interface RequestBody {
  text?: string;
}

const PROMPT = `You are an AI triage assistant specializing in cardiology, pulmonary health, and preventative care.
Given the following patient text, classify the dominant clinical domain (Cardiology, Pulmonary, Health_Management, Other),
extract up to three concise labels, provide a confidence value between 0 and 1, and recommend a single actionable next step.`;

const OLLAMA_ENDPOINT = process.env.OLLAMA_ENDPOINT ?? "http://localhost:11434/api/generate";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL ?? "llama3";

function toMockResult(text: string): AnalysisResult {
  const normalized = text.toLowerCase();
  if (normalized.includes("tachy") || normalized.includes("card")) {
    return {
      domain: "Cardiology",
      labels: ["arrhythmia suspicion", "remote ECG monitoring"],
      confidence: 0.82,
      action_suggestion: "Escalate to 24-hour wearable ECG analysis via EPI.O-NET SaaS pipeline.",
    };
  }

  if (normalized.includes("lung") || normalized.includes("oxygen")) {
    return {
      domain: "Pulmonary",
      labels: ["reduced SPO2", "respiratory fatigue"],
      confidence: 0.78,
      action_suggestion: "Trigger AI-assisted pulmonary rehab workflow with telemetry alerting.",
    };
  }

  return {
    domain: "Health_Management",
    labels: ["general wellness", "monitor vitals"],
    confidence: 0.65,
    action_suggestion: "Schedule remote coaching touchpoint and feed metrics into longitudinal analytics.",
  };
}

function clampConfidence(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

function coerceAnalysisResult(candidate: Partial<AnalysisResult>): AnalysisResult {
  return {
    domain: (candidate.domain as AnalysisResult["domain"]) ?? "Other",
    labels: Array.isArray(candidate.labels) ? candidate.labels.slice(0, 5).map(String) : [],
    confidence: clampConfidence(Number(candidate.confidence ?? 0)),
    action_suggestion: String(candidate.action_suggestion ?? "Review findings with clinical lead."),
  };
}

function extractJsonSegment(raw: string): AnalysisResult {
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error("Ollama response did not contain JSON payload.");
  }

  const jsonSlice = raw.slice(start, end + 1);
  const parsed = JSON.parse(jsonSlice) as Partial<AnalysisResult>;
  return coerceAnalysisResult(parsed);
}

async function invokeOllama(text: string): Promise<AnalysisResult> {
  const response = await fetch(OLLAMA_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      prompt: `${PROMPT}

Respond using ONLY valid JSON that matches this TypeScript type without backticks:
{
  "domain": "Cardiology" | "Pulmonary" | "Health_Management" | "Other",
  "labels": string[],
  "confidence": number,
  "action_suggestion": string
}

Patient text: """${text}"""`,
      stream: false,
    }),
  });

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({}));
    throw new Error(
      errorPayload.error ?? `Ollama request failed with status ${response.status}.`,
    );
  }

  const payload = (await response.json()) as { response?: string };
  const raw = payload.response?.trim();

  if (!raw) {
    throw new Error("Ollama returned an empty response.");
  }

  return extractJsonSegment(raw);
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as RequestBody;
  const text = body.text?.trim();

  if (!text) {
    return NextResponse.json({ error: "Text payload is required." }, { status: 400 });
  }

  try {
    const result = await invokeOllama(text);
    return NextResponse.json({ provider: "ollama", result });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected failure while contacting the AI model.";

    const fallback = toMockResult(text);
    return NextResponse.json({ provider: "mock", error: message, result: fallback }, { status: 200 });
  }
}

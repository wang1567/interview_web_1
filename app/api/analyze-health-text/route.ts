// Copilot Prompt: Build a Next.js route handler that proxies health-text analysis to an external LLM.
import { NextResponse } from "next/server";
import type { AnalysisResult } from "@/app/types/analysis";

type Locale = "en" | "zh-TW";

interface RequestBody {
  text?: string;
  mode?: "analysis" | "arrhythmia_insight";
  language?: Locale;
  telemetry?: TelemetryPayload;
}

interface TelemetryPayload {
  baselineBpm?: number;
  averageBpm?: number;
  peakBpm?: number;
  minBpm?: number;
  tachyPercentage?: number;
}

const ANALYSIS_PROMPT = `You are an AI triage assistant specializing in cardiology, pulmonary health, and preventative care.
Given the following patient text, classify the dominant clinical domain (Cardiology, Pulmonary, Health_Management, Other),
extract up to three concise labels, provide a confidence value between 0 and 1, and recommend a single actionable next step.`;

const ARRHYTHMIA_PROMPT = `You are a senior cardiac electrophysiologist preparing briefing notes for an executive interview.
Summarize the simulated telemetry to explain why an arrhythmia alert triggered, highlight the clinical risk, and name a concrete follow-up action.
Write in the requested language using 2 short sentences (max 70 words total).`;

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

async function invokeOllamaAnalysis(text: string): Promise<AnalysisResult> {
  const response = await fetch(OLLAMA_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      prompt: `${ANALYSIS_PROMPT}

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

function extractInsight(raw: string): string {
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error("Ollama response did not contain JSON payload.");
  }

  const jsonSlice = raw.slice(start, end + 1);
  const parsed = JSON.parse(jsonSlice) as { insight?: string };
  const insight = parsed.insight?.trim();

  if (!insight) {
    throw new Error("Ollama arrhythmia insight payload was empty.");
  }

  return insight;
}

function resolveLocale(language?: Locale): Locale {
  return language === "zh-TW" ? "zh-TW" : "en";
}

function describeTelemetry(telemetry?: TelemetryPayload) {
  const baseline = Math.round(Number(telemetry?.baselineBpm ?? 72));
  const average = Math.round(Number(telemetry?.averageBpm ?? baseline));
  const peak = Math.round(Number(telemetry?.peakBpm ?? average + 28));
  const minimum = Math.round(Number(telemetry?.minBpm ?? 58));
  const tachyPercentage = Number.isFinite(telemetry?.tachyPercentage)
    ? Math.max(0, Math.min(1, Number(telemetry?.tachyPercentage)))
    : 0.4;

  return {
    baseline,
    average,
    peak,
    minimum,
    tachyPercentage,
  };
}

function toLocaleDescriptor(locale: Locale): string {
  return locale === "zh-TW" ? "Traditional Chinese" : "English";
}

function formatPercentage(value: number): string {
  return `${Math.round(value * 1000) / 10}%`;
}

async function invokeOllamaArrhythmia(
  language: Locale,
  context: string | undefined,
  telemetry: TelemetryPayload | undefined,
): Promise<string> {
  const profile = describeTelemetry(telemetry);
  const response = await fetch(OLLAMA_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      prompt: `${ARRHYTHMIA_PROMPT}

Respond using ONLY valid JSON in this structure and nothing else:
{
  "insight": string
}

Requested language: ${toLocaleDescriptor(language)}
Telemetry summary:
- Baseline BPM: ${profile.baseline}
- Average BPM during burst: ${profile.average}
- Peak BPM: ${profile.peak}
- Minimum BPM: ${profile.minimum}
- Tachycardia burden: ${formatPercentage(profile.tachyPercentage)}

Upstream context:
${context ?? "No additional NLP context provided."}`,
      stream: false,
    }),
  });

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({}));
    throw new Error(errorPayload.error ?? `Ollama request failed with status ${response.status}.`);
  }

  const payload = (await response.json()) as { response?: string };
  const raw = payload.response?.trim();

  if (!raw) {
    throw new Error("Ollama returned an empty response.");
  }

  return extractInsight(raw);
}

function arrhythmiaFallback(language: Locale, telemetry?: TelemetryPayload): string {
  const profile = describeTelemetry(telemetry);

  if (language === "zh-TW") {
    return `模擬遙測顯示心跳從基準 ${profile.baseline} BPM 升至約 ${profile.peak} BPM，且高於 110 BPM 的比例約為 ${formatPercentage(
      profile.tachyPercentage,
    )}。此短暫心動過速與節律不整相符，建議立即安排延長型穿戴式 ECG 監測並通知遠距心臟團隊。`;
  }

  return `Simulated telemetry climbed from a ${profile.baseline} BPM baseline to peaks near ${profile.peak} BPM with a tachy burden of ${formatPercentage(
    profile.tachyPercentage,
  )}. The transient acceleration is consistent with an arrhythmic event—route the case to remote ECG review and keep the patient on intensified monitoring.`;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as RequestBody;
  const mode = body.mode ?? "analysis";

  if (mode === "arrhythmia_insight") {
    const language = resolveLocale(body.language);
    const context = body.text?.trim();

    try {
      const insight = await invokeOllamaArrhythmia(language, context, body.telemetry);
      return NextResponse.json({ provider: "ollama", insight });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unexpected failure while contacting the AI model.";
      const fallback = arrhythmiaFallback(language, body.telemetry);
      return NextResponse.json({ provider: "mock", error: message, insight: fallback }, { status: 200 });
    }
  }

  const text = body.text?.trim();

  if (!text) {
    return NextResponse.json({ error: "Text payload is required." }, { status: 400 });
  }

  try {
    const result = await invokeOllamaAnalysis(text);
    return NextResponse.json({ provider: "ollama", result });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected failure while contacting the AI model.";

    const fallback = toMockResult(text);
    return NextResponse.json({ provider: "mock", error: message, result: fallback }, { status: 200 });
  }
}

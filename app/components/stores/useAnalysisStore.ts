// Copilot Prompt: Create a Zustand store to orchestrate health text analysis state and ECG simulation status.
"use client";

import { create } from "zustand";
import { AnalysisResult } from "@/app/types/analysis";
import type { Language } from "@/app/components/layout/LanguageProvider";

type SimulationStatus = "IDLE" | "PENDING" | "SUCCESS";
type NlpErrorKey = "EMPTY_INPUT" | "REQUEST_FAILED";
type InsightProvider = "ollama" | "mock";

interface TelemetrySnapshot {
  baselineBpm: number;
  averageBpm: number;
  peakBpm: number;
  minBpm: number;
  tachyPercentage: number;
}

interface AnalysisStore {
  inputText: string;
  nlpLoading: boolean;
  nlpErrorKey: NlpErrorKey | null;
  nlpErrorDetail: string | null;
  nlpResult: AnalysisResult | null;
  simulationStatus: SimulationStatus;
  arrhythmiaLoading: boolean;
  arrhythmiaInsight: string | null;
  arrhythmiaError: string | null;
  arrhythmiaProvider: InsightProvider | null;
  arrhythmiaProviderMessage: string | null;
  setInputText: (value: string) => void;
  resetResult: () => void;
  analyzeText: (overrides?: { text?: string }) => Promise<void>;
  triggerSimulation: () => void;
  generateArrhythmiaInsight: (payload: { language: Language; telemetry: TelemetrySnapshot }) => Promise<void>;
}

export const useAnalysisStore = create<AnalysisStore>((set, get) => {
  let arrhythmiaAbortController: AbortController | null = null;

  return {
  inputText: "",
  nlpLoading: false,
  nlpErrorKey: null,
  nlpErrorDetail: null,
  nlpResult: null,
  simulationStatus: "IDLE",
  arrhythmiaLoading: false,
  arrhythmiaInsight: null,
  arrhythmiaError: null,
  arrhythmiaProvider: null,
  arrhythmiaProviderMessage: null,
  setInputText: (value) => set({ inputText: value }),
  resetResult: () => set({ nlpResult: null, nlpErrorKey: null, nlpErrorDetail: null }),
  analyzeText: async (overrides) => {
    const payload = overrides?.text ?? get().inputText;
    const text = payload.trim();

    if (!text) {
      set({ nlpErrorKey: "EMPTY_INPUT", nlpErrorDetail: null });
      return;
    }

    set({ nlpLoading: true, nlpErrorKey: null, nlpErrorDetail: null });

    try {
      const response = await fetch("/api/analyze-health-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        const errorPayload = await response.json().catch(() => ({}));
        throw new Error(errorPayload.error ?? "Unable to process clinical text. Try again shortly.");
      }

      const data = (await response.json()) as { result: AnalysisResult };

      set({ nlpResult: data.result, nlpLoading: false, nlpErrorKey: null, nlpErrorDetail: null });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unexpected failure while contacting the AI analysis service.";
      set({ nlpErrorKey: "REQUEST_FAILED", nlpErrorDetail: message, nlpLoading: false });
    }
  },
  triggerSimulation: () => {
    const { simulationStatus } = get();
    if (simulationStatus === "PENDING") {
      return;
    }

    if (arrhythmiaAbortController) {
      arrhythmiaAbortController.abort();
      arrhythmiaAbortController = null;
    }

    set({
      simulationStatus: "PENDING",
      arrhythmiaInsight: null,
      arrhythmiaError: null,
      arrhythmiaProvider: null,
      arrhythmiaProviderMessage: null,
      arrhythmiaLoading: false,
    });

    setTimeout(() => {
      set({ simulationStatus: "SUCCESS" });
    }, 1800);
  },
  generateArrhythmiaInsight: async ({ language, telemetry }) => {
    if (arrhythmiaAbortController) {
      arrhythmiaAbortController.abort();
    }

    const controller = new AbortController();
    arrhythmiaAbortController = controller;

    set({ arrhythmiaLoading: true, arrhythmiaError: null, arrhythmiaProviderMessage: null });

    try {
      const nlpResult = get().nlpResult;
      const contextFragments = [
        nlpResult
          ? `Latest NLP classification domain: ${nlpResult.domain}. Labels: ${(nlpResult.labels ?? []).join(", ") || "none"}. Recommended action: ${nlpResult.action_suggestion}.`
          : "No upstream NLP insight is available.",
        `Telemetry summary: baseline ${telemetry.baselineBpm} BPM, average ${telemetry.averageBpm} BPM, peak ${telemetry.peakBpm} BPM, minimum ${telemetry.minBpm} BPM, tachycardia burden ${(telemetry.tachyPercentage * 100).toFixed(1)}%.`,
      ];

      const response = await fetch("/api/analyze-health-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "arrhythmia_insight",
          language,
          text: contextFragments.join("\n"),
          telemetry,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const errorPayload = await response.json().catch(() => ({}));
        throw new Error(errorPayload.error ?? "Unable to generate arrhythmia insight. Try again shortly.");
      }

      const data = (await response.json()) as {
        provider: InsightProvider;
        insight?: string;
        error?: string;
      };

      if (!data.insight) {
        throw new Error("Arrhythmia insight payload was empty.");
      }

      set({
        arrhythmiaInsight: data.insight,
        arrhythmiaProvider: data.provider,
        arrhythmiaProviderMessage: data.error ?? null,
        arrhythmiaLoading: false,
        arrhythmiaError: null,
      });
      arrhythmiaAbortController = null;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }

      const message =
        error instanceof Error ? error.message : "Unexpected failure while contacting the AI analysis service.";
      set({
        arrhythmiaError: message,
        arrhythmiaLoading: false,
        arrhythmiaProvider: null,
        arrhythmiaProviderMessage: null,
      });
      arrhythmiaAbortController = null;
    }
  },
  };
});

// Copilot Prompt: Create a Zustand store to orchestrate health text analysis state and ECG simulation status.
"use client";

import { create } from "zustand";
import { AnalysisResult } from "@/app/types/analysis";

type SimulationStatus = "IDLE" | "PENDING" | "SUCCESS";

interface AnalysisStore {
  inputText: string;
  nlpLoading: boolean;
  nlpError: string | null;
  nlpResult: AnalysisResult | null;
  simulationStatus: SimulationStatus;
  setInputText: (value: string) => void;
  resetResult: () => void;
  analyzeText: (overrides?: { text?: string }) => Promise<void>;
  triggerSimulation: () => void;
}

export const useAnalysisStore = create<AnalysisStore>((set, get) => ({
  inputText: "",
  nlpLoading: false,
  nlpError: null,
  nlpResult: null,
  simulationStatus: "IDLE",
  setInputText: (value) => set({ inputText: value }),
  resetResult: () => set({ nlpResult: null, nlpError: null }),
  analyzeText: async (overrides) => {
    const payload = overrides?.text ?? get().inputText;
    const text = payload.trim();

    if (!text) {
      set({ nlpError: "Please provide clinical narrative text before running the analyzer." });
      return;
    }

    set({ nlpLoading: true, nlpError: null });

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

      set({ nlpResult: data.result, nlpLoading: false });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unexpected failure while contacting the AI analysis service.";
      set({ nlpError: message, nlpLoading: false });
    }
  },
  triggerSimulation: () => {
    const { simulationStatus } = get();
    if (simulationStatus === "PENDING") {
      return;
    }

    set({ simulationStatus: "PENDING" });

    setTimeout(() => {
      set({ simulationStatus: "SUCCESS" });
    }, 1800);
  },
}));

// Copilot Prompt: Implement a client-side health NLP analyzer module that orchestrates a mocked LLM flow via Zustand.
"use client";

import { FormEvent, useMemo } from "react";
import { useAnalysisStore } from "@/app/components/stores/useAnalysisStore";
import { Button } from "@/app/components/ui/Button";
import { Card } from "@/app/components/ui/Card";

const presets = [
  "Patient reports sporadic tachycardia with dizziness during evening cardio workouts.",
  "Subject experiences shortness of breath post stair climb, oxygen saturation drops to 92%.",
  "Client requests remote coaching plan for improving metabolic health markers.",
];

export function HealthNLPAnalyzer() {
  const { inputText, setInputText, analyzeText, nlpLoading, nlpError, nlpResult, resetResult } =
    useAnalysisStore();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await analyzeText();
  };

  const resultRows = useMemo(() => {
    if (!nlpResult) {
      return [];
    }

    return [
      { label: "Domain", value: nlpResult.domain },
      { label: "Labels", value: nlpResult.labels.join(", ") },
      { label: "Confidence", value: `${Math.round(nlpResult.confidence * 100)}%` },
      { label: "Action", value: nlpResult.action_suggestion },
    ];
  }, [nlpResult]);

  return (
    <Card id="module-analyzer" className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-cyan-200">Module 3 · Health NLP Analyzer</h2>
        <p className="text-sm text-slate-400">
          Proxy clinical narratives through a secured LLM gateway and surface structured insights ready for downstream SaaS workflows.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-3 md:grid-cols-3">
          {presets.map((preset) => (
            <button
              key={preset}
              type="button"
              className="rounded-lg border border-slate-800/60 bg-slate-900/70 px-3 py-2 text-left text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
              onClick={() => {
                setInputText(preset);
                resetResult();
              }}
            >
              {preset}
            </button>
          ))}
        </div>

        <textarea
          className="w-full min-h-[140px] rounded-xl border border-slate-800/60 bg-slate-900/60 p-4 text-sm text-slate-200 outline-none transition focus:border-cyan-400/60"
          placeholder="Paste clinician notes, triage transcripts, or wearable summaries..."
          value={inputText}
          onChange={(event) => setInputText(event.target.value)}
        />

        <div className="flex items-center gap-3">
          <Button type="submit" disabled={nlpLoading}>
            {nlpLoading ? "Processing..." : "Run Classification"}
          </Button>
          {nlpError && <span className="text-xs text-rose-400">{nlpError}</span>}
        </div>
      </form>

      {resultRows.length > 0 && (
        <div className="overflow-hidden rounded-xl border border-slate-800/60">
          <table className="min-w-full divide-y divide-slate-800/50">
            <tbody className="divide-y divide-slate-800/60">
              {resultRows.map((row) => (
                <tr key={row.label} className="bg-slate-900/40">
                  <th className="w-40 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {row.label}
                  </th>
                  <td className="px-4 py-3 text-sm text-slate-200">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

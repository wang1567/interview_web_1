// Copilot Prompt: Implement a client-side health NLP analyzer module that orchestrates a mocked LLM flow via Zustand.
"use client";

import { FormEvent, useMemo } from "react";
import { useAnalysisStore } from "@/app/components/stores/useAnalysisStore";
import { Button } from "@/app/components/ui/Button";
import { Card } from "@/app/components/ui/Card";
import { useLanguage } from "@/app/components/layout/LanguageProvider";

const copy = {
  en: {
    title: "Module 3 · Health NLP Analyzer",
    description:
      "Proxy clinical narratives through a secured LLM gateway and surface structured insights ready for downstream SaaS workflows.",
    presets: [
      "Patient reports sporadic tachycardia with dizziness during evening cardio workouts.",
      "Subject experiences shortness of breath post stair climb, oxygen saturation drops to 92%.",
      "Client requests remote coaching plan for improving metabolic health markers.",
    ],
    placeholder: "Paste clinician notes, triage transcripts, or wearable summaries...",
    submit: "Run Classification",
    loading: "Processing...",
    labels: {
      domain: "Domain",
      tags: "Labels",
      confidence: "Confidence",
      action: "Action",
    },
    errors: {
      EMPTY_INPUT: "Please provide clinical narrative text before running the analyzer.",
      REQUEST_FAILED: "Unable to contact the AI service. Showing fallback recommendation.",
    },
    domain: {
      Cardiology: "Cardiology",
      Pulmonary: "Pulmonary",
      Health_Management: "Health Management",
      Other: "Other",
    },
  },
  "zh-TW": {
    title: "模組 3 · 健康語意分析",
    description: "透過受控的 LLM 代理處理臨床敘述，輸出結構化洞察供後續 SaaS 工作流程使用。",
    presets: [
      "患者反映在晚間心肺訓練時偶爾出現心搏過速並伴隨頭暈。",
      "個案爬樓梯後感到呼吸急促，血氧下降至 92%。",
      "客戶希望建立遠距教練計畫以改善代謝健康指標。",
    ],
    placeholder: "貼上臨床紀錄、分診摘要或穿戴裝置報告...",
    submit: "執行分類",
    loading: "處理中...",
    labels: {
      domain: "領域",
      tags: "重點標籤",
      confidence: "置信度",
      action: "建議行動",
    },
    errors: {
      EMPTY_INPUT: "請先輸入臨床敘述後再執行分析。",
      REQUEST_FAILED: "AI 服務連線異常，已顯示備援建議。",
    },
    domain: {
      Cardiology: "心臟科",
      Pulmonary: "肺部",
      Health_Management: "健康管理",
      Other: "其他",
    },
  },
};

export function HealthNLPAnalyzer() {
  const { language } = useLanguage();
  const t = copy[language];
  const { inputText, setInputText, analyzeText, nlpLoading, nlpErrorKey, nlpResult, resetResult } =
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
      { label: t.labels.domain, value: t.domain[nlpResult.domain] ?? nlpResult.domain },
      { label: t.labels.tags, value: nlpResult.labels.join(", ") },
      { label: t.labels.confidence, value: `${Math.round(nlpResult.confidence * 100)}%` },
      { label: t.labels.action, value: nlpResult.action_suggestion },
    ];
  }, [nlpResult, t.labels.action, t.labels.confidence, t.labels.domain, t.labels.tags, t.domain]);

  const presets = t.presets;
  const errorMessage = nlpErrorKey ? t.errors[nlpErrorKey] : null;

  return (
    <Card id="module-analyzer" className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-cyan-500 dark:text-cyan-200">{t.title}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.description}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-3 md:grid-cols-3">
          {presets.map((preset) => (
            <button
              key={preset}
              type="button"
              className="rounded-lg border border-slate-200/70 bg-white/60 px-3 py-2 text-left text-xs text-slate-600 shadow-inner transition hover:border-cyan-400/40 hover:text-cyan-500 dark:border-slate-800/60 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-cyan-200"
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
          className="w-full min-h-[140px] rounded-xl border border-slate-200/70 bg-white/70 p-4 text-sm text-slate-700 outline-none transition focus:border-cyan-400/60 dark:border-slate-800/60 dark:bg-slate-900/60 dark:text-slate-200"
          placeholder={t.placeholder}
          value={inputText}
          onChange={(event) => setInputText(event.target.value)}
        />

        <div className="flex items-center gap-3">
          <Button type="submit" disabled={nlpLoading}>
            {nlpLoading ? t.loading : t.submit}
          </Button>
          {errorMessage && <span className="text-xs text-rose-400">{errorMessage}</span>}
        </div>
      </form>

      {resultRows.length > 0 && (
        <div className="overflow-hidden rounded-xl border border-slate-200/70 dark:border-slate-800/60">
          <table className="min-w-full divide-y divide-slate-200/60 dark:divide-slate-800/50">
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
              {resultRows.map((row) => (
                <tr key={row.label} className="bg-white/65 dark:bg-slate-900/40">
                  <th className="w-40 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {row.label}
                  </th>
                  <td className="px-4 py-3 text-sm text-slate-700 dark:text-slate-200">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

"use client";

// Copilot Prompt: Summarize capability alignment inside a high-contrast matrix referencing dashboard modules.
import { Card } from "@/app/components/ui/Card";
import { useLanguage } from "@/app/components/layout/LanguageProvider";

const rows = [
  {
    requirement: {
      en: "Deploy secure LLM workflows",
      "zh-TW": "部署安全的 LLM 流程",
    },
    demonstration: {
      en: "Module 3 — Health NLP Analyzer",
      "zh-TW": "模組 3 — 健康語意分析",
    },
    proof: {
      en: "Implements API proxy with structured compliance-ready schema",
      "zh-TW": "提供具結構化與合規設計的 API 代理層",
    },
  },
  {
    requirement: {
      en: "Operationalize real-time telemetry",
      "zh-TW": "落實即時遙測營運",
    },
    demonstration: {
      en: "Module 1 — ECG Data Simulator",
      "zh-TW": "模組 1 — 心電流模擬",
    },
    proof: {
      en: "Simulates arrhythmia spike pipeline with orchestration state",
      "zh-TW": "模擬心律異常事件並具備流程控制狀態",
    },
  },
  {
    requirement: {
      en: "Translate insights to growth decisions",
      "zh-TW": "把洞察轉化為成長決策",
    },
    demonstration: {
      en: "Module 4 — Growth Vector Chart",
      "zh-TW": "模組 4 — 成長向量圖",
    },
    proof: {
      en: "Animates strategic portfolio weighting for stakeholder briefings",
      "zh-TW": "以動畫呈現策略配比，支援利害關係人簡報",
    },
  },
];

const copy = {
  en: {
    title: "Final · Talent Match Matrix",
    description: "Connect hiring priorities to concrete, deployed solutions inside the EPI.O-NET dashboard.",
    headers: ["Strategic Requirement", "Module Demonstration", "Proof Point"],
  },
  "zh-TW": {
    title: "最終 · 人才匹配矩陣",
    description: "將招聘優先事項對應到已落地的儀表板模組與成果。",
    headers: ["策略需求", "模組驗證", "佐證重點"],
  },
} as const;

export function TalentMatchMatrix() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <Card id="module-talent" className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-cyan-500 dark:text-cyan-200">{t.title}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.description}</p>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200/70 dark:border-slate-800/60">
        <table className="min-w-full divide-y divide-slate-200/60 dark:divide-slate-800/60">
          <thead className="bg-white/70 text-xs uppercase tracking-wide text-slate-600 dark:bg-slate-900/60 dark:text-slate-400">
            <tr>
              {t.headers.map((header) => (
                <th key={header} className="px-4 py-3 text-left">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/50">
            {rows.map((row) => (
              <tr key={row.requirement.en} className="bg-white/60 dark:bg-slate-950/40">
                <td className="px-4 py-4 text-sm text-slate-700 dark:text-slate-200">
                  {row.requirement[language] ?? row.requirement.en}
                </td>
                <td className="px-4 py-4 text-sm text-cyan-600 dark:text-cyan-200">
                  {row.demonstration[language] ?? row.demonstration.en}
                </td>
                <td className="px-4 py-4 text-sm text-slate-600 dark:text-slate-300">
                  {row.proof[language] ?? row.proof.en}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

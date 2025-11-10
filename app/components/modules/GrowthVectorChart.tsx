// Copilot Prompt: Present a growth focus pie chart with Recharts in a dark themed shell.
"use client";

import { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card } from "@/app/components/ui/Card";
import { useLanguage } from "@/app/components/layout/LanguageProvider";

const segments = [
  {
    id: "us",
    value: 40,
    name: { en: "US Market", "zh-TW": "美國市場" },
    description: {
      en: "Targeted expansion via telehealth partnerships",
      "zh-TW": "透過遠距醫療夥伴關係深化市場滲透",
    },
  },
  {
    id: "pulmonary",
    value: 30,
    name: { en: "Pulmonary AI", "zh-TW": "肺部 AI" },
    description: {
      en: "Scaling predictive respiratory models",
      "zh-TW": "擴大呼吸系統預測模型的部署",
    },
  },
  {
    id: "saas",
    value: 30,
    name: { en: "SaaS Iteration", "zh-TW": "SaaS 迭代" },
    description: {
      en: "Accelerating platform feedback loops",
      "zh-TW": "加速平台回饋循環與產品優化",
    },
  },
];

const copy = {
  en: {
    title: "Module 4 · Growth Vector Chart",
    description:
      "Illuminate strategic energy distribution across markets, AI R&D, and SaaS acceleration via animated visualization.",
    percentSuffix: "%",
  },
  "zh-TW": {
    title: "模組 4 · 成長向量圖",
    description: "以動畫視覺化呈現市場、AI 研發與 SaaS 迭代的資源配置優先順序。",
    percentSuffix: "%",
  },
} as const;

const palette = ["#38bdf8", "#22d3ee", "#818cf8"];

export function GrowthVectorChart() {
  const { language } = useLanguage();
  const t = copy[language];

  const annotatedData = useMemo(
    () =>
      segments.map((segment) => ({
        name: segment.name[language] ?? segment.name.en,
        value: segment.value,
        description: segment.description[language] ?? segment.description.en,
        id: segment.id,
      })),
    [language],
  );

  return (
    <Card id="module-growth" className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-cyan-500 dark:text-cyan-200">{t.title}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.description}</p>
      </div>

      <div className="h-80 w-full overflow-hidden rounded-xl border border-slate-200/70 bg-white/75 dark:border-slate-800/60 dark:bg-slate-950/50">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <defs>
              <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="rgba(56,189,248,0.2)" />
              </filter>
            </defs>
            <Pie
              data={annotatedData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={110}
              innerRadius={60}
              paddingAngle={4}
              strokeWidth={0}
              isAnimationActive
              animationDuration={720}
            >
              {annotatedData.map((entry, index) => (
                <Cell key={entry.id} fill={palette[index % palette.length]} filter="url(#shadow)" />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number, name: string, payload) => [
                `${value}${t.percentSuffix} • ${(payload.payload as { description: string }).description}`,
                name,
              ]}
              contentStyle={{
                background: "#0f172a",
                border: "1px solid rgba(129,140,248,0.3)",
                borderRadius: "12px",
                color: "#e2e8f0",
              }}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              wrapperStyle={{ color: "#cbd5f5", fontSize: 12, letterSpacing: "0.04em" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

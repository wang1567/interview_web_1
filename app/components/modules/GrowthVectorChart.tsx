// Copilot Prompt: Present a growth focus pie chart with Recharts in a dark themed shell.
"use client";

import { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card } from "@/app/components/ui/Card";

const dataPoints = [
  { name: "US Market", value: 40 },
  { name: "Pulmonary AI", value: 30 },
  { name: "SaaS Iteration", value: 30 },
];

const palette = ["#38bdf8", "#22d3ee", "#818cf8"];

export function GrowthVectorChart() {
  const annotatedData = useMemo(
    () =>
      dataPoints.map((point) => ({
        ...point,
        description:
          point.name === "US Market"
            ? "Targeted expansion via telehealth partnerships"
            : point.name === "Pulmonary AI"
            ? "Scaling predictive respiratory models"
            : "Accelerating platform feedback loops",
      })),
    [],
  );

  return (
    <Card id="module-growth" className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-cyan-200">Module 4 · Growth Vector Chart</h2>
        <p className="text-sm text-slate-400">
          Illuminate strategic energy distribution across markets, AI R&D, and SaaS acceleration via animated visualization.
        </p>
      </div>

      <div className="h-80 w-full overflow-hidden rounded-xl border border-slate-800/60 bg-slate-950/50">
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
                <Cell key={entry.name} fill={palette[index % palette.length]} filter="url(#shadow)" />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number, name: string, payload) => [
                `${value}% • ${(payload.payload as { description: string }).description}`,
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

// Copilot Prompt: Simulate an ECG data stream using Recharts with Zustand-driven async status.
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import { Card } from "@/app/components/ui/Card";
import { Button } from "@/app/components/ui/Button";
import { useAnalysisStore } from "@/app/components/stores/useAnalysisStore";

interface ChartDatum {
  time: number;
  bpm: number;
}

const BASE_ECG: ChartDatum[] = Array.from({ length: 24 }).map((_, index) => ({
  time: index,
  bpm: 72 + Math.sin(index / 3) * 8 + (Math.random() - 0.5) * 5,
}));

function generateBurstSeries(): ChartDatum[] {
  return BASE_ECG.map((datum) => ({
    time: datum.time,
    bpm: datum.bpm + (Math.random() > 0.8 ? 28 : 0) + (Math.random() - 0.5) * 4,
  }));
}

export function ECGDataSimulator() {
  const { simulationStatus, triggerSimulation } = useAnalysisStore();
  const [series, setSeries] = useState<ChartDatum[]>(BASE_ECG);

  useEffect(() => {
    if (simulationStatus === "PENDING") {
      const timeout = setTimeout(() => setSeries(generateBurstSeries), 120);
      return () => clearTimeout(timeout);
    }

    if (simulationStatus === "SUCCESS") {
      const timeout = setTimeout(() => setSeries(BASE_ECG), 2400);
      return () => clearTimeout(timeout);
    }

    return undefined;
  }, [simulationStatus]);

  const statusColor = useMemo(() => {
    switch (simulationStatus) {
      case "PENDING":
        return "text-amber-300";
      case "SUCCESS":
        return "text-emerald-300";
      default:
        return "text-slate-400";
    }
  }, [simulationStatus]);

  return (
    <Card id="module-ecg" className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-cyan-200">Module 1 · AI-SaaS ECG Stream</h2>
        <p className="text-sm text-slate-400">
          Emulate live arrhythmia monitoring with state transitions feeding into downstream AI workflows.
        </p>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-400">
          <span>Status:</span>
          <span className={`font-semibold ${statusColor}`}>{simulationStatus}</span>
        </div>
        <Button onClick={triggerSimulation} disabled={simulationStatus === "PENDING"}>
          {simulationStatus === "PENDING" ? "Simulating..." : "Run Telemetry Burst"}
        </Button>
      </div>

      <div className="h-64 w-full overflow-hidden rounded-xl border border-slate-800/60 bg-slate-950/50">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={series} margin={{ top: 16, right: 24, bottom: 12, left: 12 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
            <XAxis dataKey="time" stroke="#94a3b8" tickLine={false} axisLine={{ stroke: "rgba(148,163,184,0.4)" }} />
            <YAxis domain={[40, 140]} stroke="#94a3b8" tickLine={false} axisLine={{ stroke: "rgba(148,163,184,0.4)" }} />
            <Tooltip
              contentStyle={{
                background: "#0f172a",
                border: "1px solid rgba(14,165,233,0.3)",
                borderRadius: "12px",
              }}
            />
            <ReferenceLine y={100} stroke="#f97316" strokeDasharray="6 6" label={{ value: "Alert", fill: "#f97316" }} />
            <Line
              type="monotone"
              dataKey="bpm"
              stroke="#22d3ee"
              strokeWidth={2.6}
              dot={false}
              isAnimationActive
              animationDuration={520}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

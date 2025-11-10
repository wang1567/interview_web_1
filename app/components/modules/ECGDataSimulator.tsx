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
import { useLanguage } from "@/app/components/layout/LanguageProvider";

const copy = {
  en: {
    title: "Module 1 · AI-SaaS ECG Stream",
    description: "Emulate live arrhythmia monitoring with state transitions feeding into downstream AI workflows.",
    status: "Status:",
    statusValue: {
      IDLE: "IDLE",
      PENDING: "PENDING",
      SUCCESS: "SUCCESS",
    },
    buttonIdle: "Run Telemetry Burst",
    buttonPending: "Simulating...",
    alertLabel: "Alert",
    insightTitle: "Arrhythmia Insight",
    insightPlaceholder: "Run the telemetry burst to request an AI explanation.",
    insightLoading: "Requesting localized explanation from the cardiac AI agent...",
    insightErrorPrefix: "Unable to fetch insight:",
    providerLabel: "Insight source:",
    providerValue: {
      ollama: "Local Ollama",
      mock: "Fallback (Mock)",
    },
    providerFallbackLabel: "Fallback reason:",
  },
  "zh-TW": {
    title: "模組 1 · AI-SaaS 心電流模擬",
    description: "模擬即時心律不整監測，呈現狀態轉換供後續 AI 流程串接。",
    status: "狀態：",
    statusValue: {
      IDLE: "待命",
      PENDING: "模擬中",
      SUCCESS: "完成",
    },
    buttonIdle: "啟動遙測脈衝",
    buttonPending: "模擬中...",
    alertLabel: "警戒",
    insightTitle: "心律異常解釋",
    insightPlaceholder: "啟動遙測模擬，即可請 AI 生成說明。",
    insightLoading: "正在向心律 AI 代理請求在地化解釋...",
    insightErrorPrefix: "無法取得說明：",
    providerLabel: "解釋來源：",
    providerValue: {
      ollama: "本地 Ollama",
      mock: "備援模擬",
    },
    providerFallbackLabel: "備援原因：",
  },
} as const;

interface ChartDatum {
  time: number;
  bpm: number;
}

const BASE_ECG: ChartDatum[] = Array.from({ length: 24 }).map((_, index) => ({
  time: index,
  bpm: 72 + Math.sin(index / 3) * 8 + (Math.random() - 0.5) * 5,
}));

const BASELINE_BPM = Math.round(
  BASE_ECG.reduce((accumulator, datum) => accumulator + datum.bpm, 0) / BASE_ECG.length,
);

function generateBurstSeries(): ChartDatum[] {
  return BASE_ECG.map((datum) => ({
    time: datum.time,
    bpm: datum.bpm + (Math.random() > 0.8 ? 28 : 0) + (Math.random() - 0.5) * 4,
  }));
}

interface TelemetrySummary {
  baselineBpm: number;
  averageBpm: number;
  peakBpm: number;
  minBpm: number;
  tachyPercentage: number;
}

function summarizeSeries(data: ChartDatum[]): TelemetrySummary {
  const values = data.map((datum) => datum.bpm);
  const peakBpm = Math.round(Math.max(...values));
  const minBpm = Math.round(Math.min(...values));
  const averageBpm = Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
  const tachyEpisodes = values.filter((value) => value >= 110).length;
  const tachyPercentage = values.length ? tachyEpisodes / values.length : 0;

  return {
    baselineBpm: BASELINE_BPM,
    averageBpm,
    peakBpm,
    minBpm,
    tachyPercentage,
  };
}

export function ECGDataSimulator() {
  const { language } = useLanguage();
  const t = copy[language];
  const {
    simulationStatus,
    triggerSimulation,
    generateArrhythmiaInsight,
    arrhythmiaInsight,
    arrhythmiaLoading,
    arrhythmiaError,
    arrhythmiaProvider,
    arrhythmiaProviderMessage,
  } = useAnalysisStore();
  const [series, setSeries] = useState<ChartDatum[]>(BASE_ECG);
  const [telemetrySummary, setTelemetrySummary] = useState<TelemetrySummary | null>(null);

  useEffect(() => {
    if (simulationStatus === "PENDING") {
      if (telemetrySummary) {
        return undefined;
      }

      const timeout = setTimeout(() => {
        const burstSeries = generateBurstSeries();
        setSeries(burstSeries);
        setTelemetrySummary(summarizeSeries(burstSeries));
      }, 120);

      return () => clearTimeout(timeout);
    }

    if (simulationStatus === "SUCCESS") {
      const baselineTimeout = setTimeout(() => setSeries(BASE_ECG), 2400);

      if (arrhythmiaLoading || arrhythmiaInsight || arrhythmiaError) {
        return () => clearTimeout(baselineTimeout);
      }

      if (!telemetrySummary) {
        return () => clearTimeout(baselineTimeout);
      }

      void generateArrhythmiaInsight({ language, telemetry: telemetrySummary });
      return () => clearTimeout(baselineTimeout);
    }

    return undefined;
  }, [
    simulationStatus,
    language,
    telemetrySummary,
    generateArrhythmiaInsight,
    arrhythmiaLoading,
    arrhythmiaInsight,
    arrhythmiaError,
  ]);

  const statusColor = useMemo(() => {
    switch (simulationStatus) {
      case "PENDING":
        return "text-amber-500 dark:text-amber-300";
      case "SUCCESS":
        return "text-emerald-600 dark:text-emerald-300";
      default:
        return "text-slate-500 dark:text-slate-400";
    }
  }, [simulationStatus]);

  return (
    <Card id="module-ecg" className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-cyan-500 dark:text-cyan-200">{t.title}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.description}</p>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
          <span>{t.status}</span>
          <span className={`font-semibold ${statusColor}`}>{t.statusValue[simulationStatus]}</span>
        </div>
        <Button
          onClick={() => {
            setTelemetrySummary(null);
            triggerSimulation();
          }}
          disabled={simulationStatus === "PENDING"}
        >
          {simulationStatus === "PENDING" ? t.buttonPending : t.buttonIdle}
        </Button>
      </div>

  <div className="h-64 w-full overflow-hidden rounded-xl border border-slate-200/70 bg-white/70 dark:border-slate-800/60 dark:bg-slate-950/50">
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
            <ReferenceLine
              y={100}
              stroke="#f97316"
              strokeDasharray="6 6"
              label={{ value: t.alertLabel, fill: "#f97316" }}
            />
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

      <div className="space-y-2 rounded-xl border border-slate-200/70 bg-white/70 p-4 dark:border-slate-800/70 dark:bg-slate-950/60">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{t.insightTitle}</span>
          {arrhythmiaProvider && (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {t.providerLabel}
              <span className="ml-1 font-medium text-cyan-600 dark:text-cyan-200">
                {t.providerValue[arrhythmiaProvider]}
              </span>
            </span>
          )}
        </div>

        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {arrhythmiaLoading
            ? t.insightLoading
            : arrhythmiaInsight ?? t.insightPlaceholder}
        </p>

        {arrhythmiaError && (
          <p className="text-xs text-rose-500 dark:text-rose-300">
            {t.insightErrorPrefix} {arrhythmiaError}
          </p>
        )}

        {arrhythmiaProvider === "mock" && arrhythmiaProviderMessage && (
          <p className="text-xs text-amber-500 dark:text-amber-300">
            {t.providerFallbackLabel} {arrhythmiaProviderMessage}
          </p>
        )}
      </div>
    </Card>
  );
}

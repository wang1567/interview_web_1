// Copilot Prompt: Summarize capability alignment inside a high-contrast matrix referencing dashboard modules.
import { Card } from "@/app/components/ui/Card";

const rows = [
  {
    requirement: "Deploy secure LLM workflows",
    demonstration: "Module 3 — Health NLP Analyzer",
    proof: "Implements API proxy with structured compliance-ready schema",
  },
  {
    requirement: "Operationalize real-time telemetry",
    demonstration: "Module 1 — ECG Data Simulator",
    proof: "Simulates arrhythmia spike pipeline with orchestration state",
  },
  {
    requirement: "Translate insights to growth decisions",
    demonstration: "Module 4 — Growth Vector Chart",
    proof: "Animates strategic portfolio weighting for stakeholder briefings",
  },
];

export function TalentMatchMatrix() {
  return (
    <Card id="module-talent" className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-cyan-200">Final · Talent Match Matrix</h2>
        <p className="text-sm text-slate-400">
          Connect hiring priorities to concrete, deployed solutions inside the EPI.O-NET dashboard.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-800/60">
        <table className="min-w-full divide-y divide-slate-800/60">
          <thead className="bg-slate-900/60 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-4 py-3 text-left">Strategic Requirement</th>
              <th className="px-4 py-3 text-left">Module Demonstration</th>
              <th className="px-4 py-3 text-left">Proof Point</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {rows.map((row) => (
              <tr key={row.requirement} className="bg-slate-950/40">
                <td className="px-4 py-4 text-sm text-slate-200">{row.requirement}</td>
                <td className="px-4 py-4 text-sm text-cyan-200">{row.demonstration}</td>
                <td className="px-4 py-4 text-sm text-slate-300">{row.proof}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

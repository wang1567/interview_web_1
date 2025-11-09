// Copilot Prompt: Craft a high-contrast header with project identity, tagline, and theme switcher.
import { ThemeToggle } from "@/app/components/layout/ThemeToggle";

export function Header() {
  return (
    <header className="flex flex-col gap-4 border-b border-slate-800/60 bg-slate-950/80 px-6 py-5 shadow-lg shadow-cyan-950/10 backdrop-blur lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-1">
        <div className="flex items-center gap-3 text-lg font-semibold text-cyan-300">
          <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-bold tracking-[0.25em] uppercase text-cyan-200">
            EPI.O-NET
          </span>
          <span className="text-slate-100">Intelligence Dashboard</span>
        </div>
        <p className="max-w-2xl text-sm text-slate-400">
          Crafted by <span className="font-semibold text-slate-200">Interview Candidate</span> — bridging clinical AI insights, SaaS telemetry, and growth vectors in one cohesive command center.
        </p>
      </div>
      <div className="flex items-center justify-end gap-3">
        <div className="rounded-full border border-slate-800/60 bg-slate-900 px-4 py-2 text-xs uppercase tracking-wide text-slate-400">
          Beta R&D
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}

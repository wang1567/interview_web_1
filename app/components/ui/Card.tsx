// Copilot Prompt: Deliver a lightweight card wrapper for module surfaces within the dashboard.
import { type HTMLAttributes } from "react";

export function Card({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  const composed = `group relative overflow-hidden rounded-2xl border border-slate-800/70 p-[1px] shadow-lg shadow-cyan-950/20 transition duration-300 hover:border-cyan-400/40 hover:shadow-cyan-900/40 dark:bg-slate-900/60 bg-white/70 ${className}`.trim();

  return (
    <div className={composed} {...props}>
  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_55%)] opacity-0 transition duration-500 group-hover:opacity-100" />
  <div className="relative z-10 rounded-[calc(1.5rem-2px)] bg-white/80 p-6 backdrop-blur dark:bg-slate-950/80">
        {children}
      </div>
    </div>
  );
}

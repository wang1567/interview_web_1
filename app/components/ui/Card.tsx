// Copilot Prompt: Deliver a lightweight card wrapper for module surfaces within the dashboard.
import { type HTMLAttributes } from "react";

export function Card({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  const composed = `rounded-xl border border-slate-800/70 bg-slate-900/60 p-6 shadow-lg shadow-cyan-950/20 backdrop-blur ${className}`.trim();

  return (
    <div className={composed} {...props}>
      {children}
    </div>
  );
}

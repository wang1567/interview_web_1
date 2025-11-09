// Copilot Prompt: Design a vertical navigation rail linking core dashboard modules.
const navigation = [
  { href: "#module-ecg", label: "ECG Data Simulator" },
  { href: "#module-analyzer", label: "Health NLP Analyzer" },
  { href: "#module-growth", label: "Growth Vector Chart" },
  { href: "#module-talent", label: "Talent Match Matrix" },
];

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-800/60 bg-slate-950/70 p-6 shadow-lg shadow-cyan-950/10 backdrop-blur xl:block">
      <div className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Navigation</div>
      <nav className="space-y-3">
        {navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="block rounded-lg border border-transparent bg-slate-900/40 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}

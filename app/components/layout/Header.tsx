"use client";

// Copilot Prompt: Craft a high-contrast header with project identity, tagline, and theme switcher.
import { motion } from "framer-motion";
import { ThemeToggle } from "@/app/components/layout/ThemeToggle";
import { LanguageToggle } from "@/app/components/layout/LanguageToggle";
import { useLanguage } from "@/app/components/layout/LanguageProvider";

const copy = {
  en: {
    title: "Intelligence Dashboard",
    tagline:
      "Crafted by Interview Candidate — bridging clinical AI insights, SaaS telemetry, and growth vectors in one cohesive command center.",
    badge: "Beta R&D",
  },
  "zh-TW": {
    title: "智慧分析儀表板",
    tagline:
      "由面試候選人打造，將臨床 AI 洞察、SaaS 遠端監測與成長策略串聯於同一控台。",
    badge: "研發測試",
  },
};

export function Header() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
  <header className="relative overflow-hidden border-b border-slate-800/60 bg-white/60 px-6 py-6 shadow-lg shadow-cyan-950/10 backdrop-blur dark:bg-slate-950/70">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.35),transparent_55%)] opacity-50 blur-3xl dark:opacity-70" />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-2"
        >
          <div className="flex items-center gap-3 text-lg font-semibold text-cyan-200">
            <motion.span
              className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.25em] text-cyan-100"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            >
              EPI.O-NET
            </motion.span>
            <span className="bg-gradient-to-r from-cyan-200 via-sky-200 to-indigo-200 bg-clip-text text-transparent">
              {t.title}
            </span>
          </div>
          <motion.p
            className="max-w-2xl text-sm leading-relaxed text-slate-300 dark:text-slate-400"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.18 }}
          >
            {t.tagline}
          </motion.p>
        </motion.div>

        <motion.div
          className="flex items-center justify-end gap-3"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.24 }}
        >
          <div className="rounded-full border border-slate-800/60 bg-white/60 px-4 py-2 text-xs uppercase tracking-wide text-slate-600 shadow-inner dark:bg-slate-900/70 dark:text-slate-300">
            {t.badge}
          </div>
          <LanguageToggle />
          <ThemeToggle />
        </motion.div>
      </div>
    </header>
  );
}

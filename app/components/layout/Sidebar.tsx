"use client";

// Copilot Prompt: Design a vertical navigation rail linking core dashboard modules.
import { motion } from "framer-motion";
import { useLanguage } from "@/app/components/layout/LanguageProvider";

const navigation = [
  {
    href: "#module-ecg",
    labels: { en: "ECG Data Simulator", "zh-TW": "ECG 資料模擬" },
  },
  {
    href: "#module-analyzer",
    labels: { en: "Health NLP Analyzer", "zh-TW": "健康 NLP 分析" },
  },
  {
    href: "#module-growth",
    labels: { en: "Growth Vector Chart", "zh-TW": "成長向量圖" },
  },
  {
    href: "#module-talent",
    labels: { en: "Talent Match Matrix", "zh-TW": "人才匹配矩陣" },
  },
];

const navHeading = {
  en: "Navigation",
  "zh-TW": "導覽",
};

export function Sidebar() {
  const { language } = useLanguage();
  const heading = navHeading[language] ?? navHeading.en;

  return (
    <aside className="relative hidden w-64 shrink-0 border-r border-slate-800/60 bg-white/50 p-6 shadow-lg shadow-cyan-950/10 backdrop-blur dark:bg-slate-950/60 xl:block">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(34,211,238,0.12),transparent_60%)] opacity-60" />
      <motion.div layout className="relative mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
        {heading}
      </motion.div>
      <nav className="relative space-y-3">
        {navigation.map((item, index) => (
          <motion.a
            key={item.href}
            href={item.href}
            className="block rounded-xl border border-transparent bg-white/40 px-4 py-3 text-sm font-medium text-slate-600 shadow-inner transition md:hover:-translate-y-0.5 md:hover:border-cyan-400/40 md:hover:text-cyan-500 dark:bg-slate-900/50 dark:text-slate-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            transition={{ type: "spring", stiffness: 320, damping: 26, delay: index * 0.02 }}
          >
            {item.labels[language] ?? item.labels.en}
          </motion.a>
        ))}
      </nav>
    </aside>
  );
}

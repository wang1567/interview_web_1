// Copilot Prompt: Implement a button that toggles between English and Traditional Chinese UI labels.
"use client";

import { useEffect, useState } from "react";
import { Button } from "@/app/components/ui/Button";
import { useLanguage } from "@/app/components/layout/LanguageProvider";

const labels = {
  "en": {
    aria: "Switch language",
    en: "English",
    zh: "繁體中文",
    button: "繁體中文",
  },
  "zh-TW": {
    aria: "切換顯示語言",
    en: "English",
    zh: "繁體中文",
    button: "English",
  },
};

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setMounted(true), 0);
    return () => window.clearTimeout(id);
  }, []);

  const nextLanguage = language === "en" ? "zh-TW" : "en";
  const copy = labels[language];

  return (
    <Button
      aria-label={copy.aria}
      variant="ghost"
      size="sm"
      disabled={!mounted}
      onClick={() => setLanguage(nextLanguage)}
      className="border border-slate-700/70 text-xs font-semibold uppercase tracking-wide"
    >
      {copy.button}
    </Button>
  );
}

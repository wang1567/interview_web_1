// Copilot Prompt: Create a theme toggle that flips between light and dark presentation modes.
"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Button } from "@/app/components/ui/Button";
import { useLanguage } from "@/app/components/layout/LanguageProvider";

const textMap = {
  en: {
    aria: "Toggle color theme",
    loading: "Dark Mode",
    switchToLight: "Light Mode",
    switchToDark: "Dark Mode",
  },
  "zh-TW": {
    aria: "切換色彩主題",
    loading: "暗色模式",
    switchToLight: "切換為亮色",
    switchToDark: "切換為暗色",
  },
};

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { language } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timeout);
  }, []);

  const isDark = theme === "dark";
  const copy = textMap[language];

  if (!mounted) {
    return (
      <Button
        aria-label={copy.aria}
        variant="ghost"
        size="sm"
        disabled
        className="border border-slate-700/70 text-xs font-semibold uppercase tracking-wide"
      >
        {copy.loading}
      </Button>
    );
  }

  return (
    <Button
      aria-label={copy.aria}
      variant="ghost"
      size="sm"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      disabled={!mounted}
      className="border border-slate-700/70 text-xs font-semibold uppercase tracking-wide"
    >
      {isDark ? copy.switchToLight : copy.switchToDark}
    </Button>
  );
}

// Copilot Prompt: Create a theme toggle that flips between light and dark presentation modes.
"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Button } from "@/app/components/ui/Button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timeout);
  }, []);

  const isDark = theme === "dark";

  if (!mounted) {
    return (
      <Button
        aria-label="Toggle color theme"
        variant="ghost"
        size="sm"
        disabled
        className="border border-slate-700/70 text-xs font-semibold uppercase tracking-wide"
      >
        Dark Mode
      </Button>
    );
  }

  return (
    <Button
      aria-label="Toggle color theme"
      variant="ghost"
      size="sm"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      disabled={!mounted}
      className="border border-slate-700/70 text-xs font-semibold uppercase tracking-wide"
    >
      {isDark ? "Light Mode" : "Dark Mode"}
    </Button>
  );
}

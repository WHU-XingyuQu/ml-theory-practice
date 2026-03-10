"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { locale } = useLocale();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-10 w-24 rounded-full border border-slate-300 dark:border-slate-700" aria-hidden="true" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      className="inline-flex h-10 items-center rounded-full border border-slate-300 px-4 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-white/80 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-900/80"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={locale === "zh" ? "切换明暗模式" : "Toggle color mode"}
    >
      {locale === "zh" ? (isDark ? "深色" : "浅色") : isDark ? "Dark" : "Light"}
    </button>
  );
}

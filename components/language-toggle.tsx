"use client";

import { useLocale } from "@/components/locale-provider";

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className="inline-flex h-10 items-center rounded-full border border-slate-300 bg-white/70 p-1 text-sm dark:border-slate-700 dark:bg-slate-900/70"
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        className={`rounded-full px-3 py-1.5 font-semibold transition ${
          locale === "en"
            ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
            : "text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
        }`}
        onClick={() => setLocale("en")}
      >
        EN
      </button>
      <button
        type="button"
        className={`rounded-full px-3 py-1.5 font-semibold transition ${
          locale === "zh"
            ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
            : "text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
        }`}
        onClick={() => setLocale("zh")}
      >
        中
      </button>
    </div>
  );
}

"use client";

import Link from "next/link";
import { LanguageToggle } from "@/components/language-toggle";
import { useLocale } from "@/components/locale-provider";
import { ThemeToggle } from "@/components/theme-toggle";

type SiteHeaderProps = {
  onOpenSidebar: () => void;
};

export function SiteHeader({ onOpenSidebar }: SiteHeaderProps) {
  const { locale } = useLocale();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[rgb(var(--background))]/88 backdrop-blur dark:border-slate-800">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-slate-900 lg:hidden dark:border-slate-700 dark:text-slate-100"
          aria-label={locale === "zh" ? "打开章节导航" : "Open chapter navigation"}
          onClick={onOpenSidebar}
        >
          <span className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
          </span>
        </button>

        <Link href="/" className="min-w-0 flex-1">
          <div
            className={`text-sm font-semibold text-teal-700 dark:text-teal-300 ${
              locale === "zh" ? "tracking-[0.08em]" : "uppercase tracking-[0.22em]"
            }`}
          >
            {locale === "zh" ? "机器学习理论与实践" : "ML Theory & Practice"}
          </div>
          <div className="truncate text-sm text-slate-600 dark:text-slate-400">
            {locale === "zh" ? "面向文档的机器学习开源课程平台" : "Documentation-first machine learning courseware"}
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex dark:text-slate-300">
          <Link href="/" className="transition hover:text-slate-950 dark:hover:text-white">
            {locale === "zh" ? "首页" : "Home"}
          </Link>
          <Link href="/docs" className="transition hover:text-slate-950 dark:hover:text-white">
            {locale === "zh" ? "文档" : "Documentation"}
          </Link>
          <a
            href="https://github.com/your-org/ml-theory-practice"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-slate-950 dark:hover:text-white"
          >
            GitHub
          </a>
        </nav>

        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}

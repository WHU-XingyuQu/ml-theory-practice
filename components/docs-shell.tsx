"use client";

import { useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { SidebarNav } from "@/components/sidebar-nav";
import { SiteHeader } from "@/components/site-header";

type DocsShellProps = {
  children: React.ReactNode;
};

export function DocsShell({ children }: DocsShellProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { locale } = useLocale();

  return (
    <div className="min-h-screen">
      <SiteHeader onOpenSidebar={() => setMobileSidebarOpen(true)} />

      <div className="mx-auto flex w-full max-w-7xl gap-8 px-4 pb-12 pt-6 sm:px-6 lg:px-8">
        <aside className="hidden w-80 shrink-0 lg:block">
          <div className="sticky top-24">
            <SidebarNav />
          </div>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>

      {mobileSidebarOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/45 backdrop-blur-sm"
            aria-label={locale === "zh" ? "关闭导航菜单" : "Close navigation menu"}
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative z-10 h-full w-[88vw] max-w-sm border-r border-slate-200 bg-[rgb(var(--background))] p-4 shadow-2xl dark:border-slate-800">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {locale === "zh" ? "导航" : "Navigation"}
                </p>
                <p className="mt-1 text-lg font-semibold text-slate-950 dark:text-slate-50">
                  {locale === "zh" ? "课程章节" : "Course chapters"}
                </p>
              </div>
              <button
                type="button"
                className="rounded-full border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:text-slate-100"
                onClick={() => setMobileSidebarOpen(false)}
              >
                {locale === "zh" ? "关闭" : "Close"}
              </button>
            </div>
            <SidebarNav onNavigate={() => setMobileSidebarOpen(false)} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

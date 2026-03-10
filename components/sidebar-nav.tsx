"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { chapters } from "@/lib/navigation";
import { resolveLocalizedString } from "@/lib/locale";

type SidebarNavProps = {
  onNavigate?: () => void;
};

export function SidebarNav({ onNavigate }: SidebarNavProps) {
  const pathname = usePathname();
  const { locale } = useLocale();
  const initialOpen = useMemo(
    () =>
      chapters.reduce<Record<string, boolean>>((accumulator, chapter, index) => {
        accumulator[chapter.id] = pathname.startsWith(chapter.items[0]?.href ?? "") || index === 0;
        return accumulator;
      }, {}),
    [pathname]
  );
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>(initialOpen);

  useEffect(() => {
    setOpenChapters((current) => ({
      ...current,
      ...initialOpen
    }));
  }, [initialOpen]);

  return (
    <nav className="panel p-4" aria-label="Chapter navigation">
      <div className="mb-4 border-b border-slate-200/80 pb-4 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          {locale === "zh" ? "课程导航" : "Course map"}
        </p>
        <h2 className="mt-2 text-xl font-semibold text-slate-950 dark:text-slate-50">
          {locale === "zh" ? "机器学习" : "Machine Learning"}
        </h2>
      </div>

      <div className="space-y-3">
        {chapters.map((chapter) => {
          const isOpen = openChapters[chapter.id];

          return (
            <section key={chapter.id} className="rounded-2xl border border-slate-200/80 bg-white/50 p-3 dark:border-slate-800 dark:bg-slate-900/40">
              <button
                type="button"
                className="flex w-full items-start justify-between gap-3 text-left"
                onClick={() =>
                  setOpenChapters((current) => ({
                    ...current,
                    [chapter.id]: !current[chapter.id]
                  }))
                }
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                    {resolveLocalizedString(chapter.label, locale)}
                  </p>
                  <p className="mt-1 text-base font-semibold text-slate-950 dark:text-slate-50">
                    {resolveLocalizedString(chapter.title, locale)}
                  </p>
                </div>
                <span
                  className={`mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-300 text-xs font-semibold transition dark:border-slate-700 ${
                    isOpen ? "rotate-45" : "rotate-0"
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>

              {isOpen ? (
                <div className="mt-4 space-y-2">
                  {chapter.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onNavigate}
                      className={`block rounded-xl px-3 py-2 text-sm transition ${
                        pathname === item.href
                          ? "bg-teal-500/12 font-semibold text-teal-800 dark:bg-teal-400/12 dark:text-teal-300"
                          : "text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800/70"
                      }`}
                    >
                      {resolveLocalizedString(item.title, locale)}
                    </Link>
                  ))}
                </div>
              ) : null}
            </section>
          );
        })}
      </div>
    </nav>
  );
}

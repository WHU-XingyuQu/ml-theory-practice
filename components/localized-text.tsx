"use client";

import type { ElementType, ReactNode } from "react";
import { useLocale } from "@/components/locale-provider";

type LocalizedTextProps = {
  en: ReactNode;
  zh: ReactNode;
  as?: ElementType;
  className?: string;
};

export function LocalizedText({ en, zh, as, className }: LocalizedTextProps) {
  const { locale } = useLocale();
  const Component = as ?? "span";

  return <Component className={className}>{locale === "zh" ? zh : en}</Component>;
}

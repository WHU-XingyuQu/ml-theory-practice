"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Locale } from "@/lib/locale";

const STORAGE_KEY = "ml-theory-practice-locale";

type LocaleContextValue = {
  locale: Locale;
  mounted: boolean;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

type LocaleProviderProps = {
  children: React.ReactNode;
};

export function LocaleProvider({ children }: LocaleProviderProps) {
  const [locale, setLocale] = useState<Locale>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const storedLocale = window.localStorage.getItem(STORAGE_KEY);

    if (storedLocale === "en" || storedLocale === "zh") {
      setLocale(storedLocale);
    } else if (navigator.language.toLowerCase().startsWith("zh")) {
      setLocale("zh");
    }

    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, locale);
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale, mounted]);

  return (
    <LocaleContext.Provider
      value={{
        locale,
        mounted,
        setLocale,
        toggleLocale: () => setLocale((current) => (current === "en" ? "zh" : "en"))
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider");
  }

  return context;
}

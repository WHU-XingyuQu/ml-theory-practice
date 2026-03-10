"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { useTheme } from "next-themes";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark, oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";

type CodeBlockProps = {
  code: string;
  language?: string;
};

export function CodeBlock({ code, language = "text" }: CodeBlockProps) {
  const { locale } = useLocale();
  const { resolvedTheme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch (error) {
      console.error("Unable to copy code block", error);
    }
  }

  return (
    <div className="my-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 shadow-panel dark:border-slate-800 dark:bg-slate-950/80">
      <div className="flex items-center justify-between border-b border-slate-200/80 px-4 py-3 dark:border-slate-800">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">{language}</span>
        <button
          type="button"
          className="rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-900"
          onClick={handleCopy}
        >
          {copied ? (locale === "zh" ? "已复制" : "Copied") : locale === "zh" ? "复制" : "Copy"}
        </button>
      </div>

      <SyntaxHighlighter
        language={language.toLowerCase()}
        style={mounted && resolvedTheme === "dark" ? oneDark : oneLight}
        customStyle={{
          margin: 0,
          padding: "1.25rem",
          background: "transparent",
          fontFamily: "var(--font-mono)",
          fontSize: "0.92rem",
          lineHeight: "1.7"
        }}
        codeTagProps={{
          style: {
            fontFamily: "var(--font-mono)"
          }
        }}
        wrapLongLines
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

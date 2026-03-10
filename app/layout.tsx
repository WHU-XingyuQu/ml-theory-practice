import type { Metadata } from "next";
import { IBM_Plex_Sans, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { DocsShell } from "@/components/docs-shell";
import { LocaleProvider } from "@/components/locale-provider";
import { ThemeProvider } from "@/components/theme-provider";

const uiFont = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ui",
  weight: ["400", "500", "600", "700"]
});

const copyFont = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-copy",
  weight: ["400", "600", "700"]
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"]
});

export const metadata: Metadata = {
  title: "ML Theory & Practice",
  description: "An open-source machine learning course that pairs theory, math, and runnable code."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${uiFont.variable} ${copyFont.variable} ${monoFont.variable}`}
    >
      <body className="antialiased">
        <ThemeProvider>
          <LocaleProvider>
            <DocsShell>{children}</DocsShell>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

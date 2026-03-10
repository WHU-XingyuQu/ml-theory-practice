import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./mdx-components.tsx"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-ui)"],
        serif: ["var(--font-copy)"],
        mono: ["var(--font-mono)"]
      },
      boxShadow: {
        panel: "0 18px 45px -24px rgba(15, 23, 42, 0.35)"
      }
    }
  },
  plugins: [typography]
};

export default config;

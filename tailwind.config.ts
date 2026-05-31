import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        secondary: "var(--text-secondary)",
        line: "var(--border)",
        surface: "var(--surface)",
        "surface-hover": "var(--surface-hover)",
        coral: "#fe773d",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
      },
      fontSize: {
        label: ["11px", { lineHeight: "1.25" }],
        meta: ["15px", { lineHeight: "1.3" }],
      },
      gridTemplateColumns: {
        "split": "minmax(0,1.45fr) minmax(0,3.55fr)",
      },
    },
  },
  plugins: [],
};
export default config;

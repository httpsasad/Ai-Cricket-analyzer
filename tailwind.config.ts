import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card-bg)",
          foreground: "var(--foreground)",
          hover: "var(--card-hover)",
          border: "var(--card-border)",
        },
        pitch: {
          DEFAULT: "var(--pitch-color)",
          glow: "var(--pitch-glow)",
          dark: "var(--pitch-dark)",
        },
        cricket: {
          red: "var(--cricket-red)",
          gold: "var(--cricket-gold)",
          blue: "var(--cricket-blue)",
          cyan: "var(--cricket-cyan)",
          purple: "var(--cricket-purple)",
        },
        muted: {
          DEFAULT: "var(--card-border)",
          foreground: "#94A3B8",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-glow": "pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "ticker-slide": "tickerSlide 25s linear infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 12px rgba(239, 68, 68, 0.6)" },
          "50%": { opacity: "0.5", boxShadow: "0 0 4px rgba(239, 68, 68, 0.2)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

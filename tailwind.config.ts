import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0B",
        panel: "#141414",
        "panel-raised": "#1A1A1A",
        hairline: "rgba(212,175,55,0.25)",
        gold: "#D4AF37",
        "gold-light": "#E8C96A",
        "gold-muted": "#A8893C",
        spectrum: {
          amber:   "#D4AF37",
          orange:  "#C9A84C",
          coral:   "#E8C96A",
          magenta: "#B8973B",
          violet:  "#D4AF37",
          blue:    "#C9A84C",
          teal:    "#A8893C",
          green:   "#D4AF37",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "spectrum-gradient":
          "linear-gradient(90deg, #A8893C 0%, #D4AF37 35%, #E8C96A 65%, #D4AF37 100%)",
        "spectrum-conic":
          "conic-gradient(from 180deg, #A8893C, #D4AF37, #E8C96A, #D4AF37, #A8893C)",
        "spectrum-radial":
          "radial-gradient(circle at center, #D4AF37 0%, #A8893C 45%, transparent 72%)",
        "gold-gradient":
          "linear-gradient(90deg, #A8893C 0%, #D4AF37 50%, #E8C96A 100%)",
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-delayed": "float 9s ease-in-out infinite 1.2s",
        "spin-slow": "spin 30s linear infinite",
        "spin-slower": "spin 50s linear infinite",
        shimmer: "shimmer 3s linear infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-22px) translateX(10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.04)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

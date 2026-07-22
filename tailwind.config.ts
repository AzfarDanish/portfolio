import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontSize: {
      xs: ["0.8125rem", { lineHeight: "1rem" }],
      sm: ["0.9375rem", { lineHeight: "1.25rem" }],
      base: ["1.0625rem", { lineHeight: "1.5rem" }],
      lg: ["1.1875rem", { lineHeight: "1.75rem" }],
      xl: ["1.375rem", { lineHeight: "1.75rem" }],
      "2xl": ["1.625rem", { lineHeight: "2rem" }],
      "3xl": ["2rem", { lineHeight: "2.25rem" }],
      "4xl": ["2.4375rem", { lineHeight: "2.5rem" }],
      "5xl": ["3.25rem", { lineHeight: "1" }],
      "6xl": ["4rem", { lineHeight: "1" }],
      "7xl": ["5rem", { lineHeight: "1" }],
    },
    extend: {
      fontFamily: {
        sans: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        ink: "#0f0f0f",
        navy: "#0f172a",
        slate: "#1e293b",
        blue: "#2563eb",
        emerald: "#059669",
        amber: "#d97706",
        coral: "#e11d48",
        muted: "#6b6b6b",
        border: "#e2e2e2",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease forwards",
        "blink": "blink 1s step-end infinite",
        "slide-up": "slideUp 0.4s ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

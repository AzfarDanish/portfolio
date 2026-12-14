import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-space)", "system-ui", "sans-serif"],
        display: ["var(--font-anton)", "Impact", "sans-serif"],
        space: ["var(--font-space)", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#111111",
        paper: "#F6F6F4",
        lime: "#C6F135",
        muted: "#6B6B6B",
        "muted-light": "#A3A3A3",
        line: "#D9D9D4",
        "line-dark": "#2A2A2A",
        // keep a few legacy names used nowhere after rewrite, harmless
        navy: "#0f172a",
        slate: "#1e293b",
        blue: "#2563eb",
      },
      fontSize: {
        "display-xl": ["clamp(4.5rem, 14vw, 14rem)", { lineHeight: "0.88", letterSpacing: "-0.01em" }],
        "display-lg": ["clamp(3rem, 9vw, 9rem)", { lineHeight: "0.9", letterSpacing: "-0.01em" }],
        "display-md": ["clamp(2.25rem, 5.5vw, 5.5rem)", { lineHeight: "0.95", letterSpacing: "-0.01em" }],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        "rise-up": {
          "0%": { transform: "translateY(110%)" },
          "100%": { transform: "translateY(0%)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "line-grow": {
          "0%": { transform: "scaleY(0)" },
          "100%": { transform: "scaleY(1)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-slow": "marquee 45s linear infinite",
        "marquee-reverse": "marquee-reverse 32s linear infinite",
        "rise-up": "rise-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fade-in 0.8s ease forwards",
        "line-grow": "line-grow 1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#050505",
        surface: "#0A0C10",
        "surface-2": "#0E1117",
        border: "#1A1D24",
        ink: "#FFFFFF",
        muted: "#8A8F98",
        accent: "#4F8CFF",
        "accent-2": "#7B61FF",
        success: "#00FF99",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "grad-primary": "linear-gradient(135deg, #4F8CFF 0%, #7B61FF 100%)",
        "grad-radial-accent":
          "radial-gradient(circle at 50% 0%, rgba(79,140,255,0.18), transparent 60%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(79,140,255,0.25)",
        "glow-purple": "0 0 40px rgba(123,97,255,0.25)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        marquee: "marquee 28s linear infinite",
      },
      maxWidth: {
        content: "1240px",
      },
    },
  },
  plugins: [],
};

export default config;

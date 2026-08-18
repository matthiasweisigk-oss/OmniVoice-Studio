import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0C0E",
        paper: "#F3F1EC",
        plinth: "#2A2B2E",
        gate: {
          a: "#B9C0C6",
          "a-dark": "#7C848B",
          b: "#3B3FA0",
          "b-dark": "#1F2263",
          c: "#B8862F",
          "c-dark": "#6E4E18",
          d: "#B05A2C",
          "d-dark": "#6B3417",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        grotesk: ["var(--font-grotesk)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      transitionTimingFunction: {
        "gate-strategic": "cubic-bezier(0.4, 0.0, 0.2, 1)",
        "gate-dynamic": "cubic-bezier(0.7, 0.0, 0.3, 1.4)",
      },
    },
  },
  plugins: [],
};

export default config;

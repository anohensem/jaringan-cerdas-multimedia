import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        abyss: {
          navy: "#041521",
          ocean: "#082C40",
          blue: "#0B4058",
          teal: "#087E83",
          cyan: "#69E4E2",
          white: "#E8F5F4",
          coral: "#E6A48F",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "abyss-gradient":
          "linear-gradient(180deg, #062133 0%, #041521 32%, #051c2c 65%, #03101a 100%)",
        "specimen-glow":
          "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(105, 228, 226, 0.12), transparent 45%)",
      },
      boxShadow: {
        abyss: "0 20px 50px -15px rgba(2, 10, 18, 0.85)",
        biolum: "0 0 32px -6px rgba(105, 228, 226, 0.25)",
        "biolum-sm": "0 0 18px -4px rgba(105, 228, 226, 0.2)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0px, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(0, -18px, 0) rotate(1.5deg)" },
        },
        floatDrift: {
          "0%, 100%": { transform: "translate3d(0, 0px, 0)" },
          "33%": { transform: "translate3d(10px, -14px, 0)" },
          "66%": { transform: "translate3d(-8px, -6px, 0)" },
        },
        pulseBiolum: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.85" },
        },
        causticShift: {
          "0%, 100%": { transform: "translate3d(-3%, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(3%, 2%, 0) scale(1.06)" },
        },
        fishSwim: {
          "0%": { transform: "translate3d(-12vw, 0, 0)" },
          "50%": { transform: "translate3d(50vw, -18px, 0)" },
          "100%": { transform: "translate3d(115vw, 6px, 0)" },
        },
        kelpSway: {
          "0%, 100%": { transform: "rotate(-2.5deg)" },
          "50%": { transform: "rotate(2.5deg)" },
        },
      },
      animation: {
        "float-slow": "floatSlow 9s ease-in-out infinite",
        "float-drift": "floatDrift 13s ease-in-out infinite",
        "pulse-biolum": "pulseBiolum 6s ease-in-out infinite",
        "caustic-shift": "causticShift 16s ease-in-out infinite",
        "fish-swim": "fishSwim 34s linear infinite",
        "kelp-sway": "kelpSway 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

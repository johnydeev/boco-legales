import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta de marca Boco Legales
        navy: {
          DEFAULT: "#0C1E3C", // Azul marino principal
          light: "#1a2d4d", // Variante clara (placeholders, cards)
          dark: "#060f1e", // Variante muy oscura (footer)
        },
        gold: {
          DEFAULT: "#C9A84C", // Dorado principal
          soft: "#dcc079", // Dorado suave para hovers
        },
        offwhite: "#F5F5F5", // Fondo de sección contacto
      },
      fontFamily: {
        // Variables expuestas por next/font en layout.tsx
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.6)", opacity: "0" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.66, 0, 0, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#0D0D0D",
        elevated: "#1A1A1A",
        surface: "#232025",
        magenta: {
          DEFAULT: "#C837AB",
          light: "#E85FD1",
        },
        orange: {
          DEFAULT: "#FF4D2E",
          light: "#FF8A5C",
        },
        cream: "#F7F3EF",
        muted: "#C9C2C7",
        border: {
          subtle: "#3A343B",
          neon: "rgba(200,55,171,0.4)",
        },
      },
      fontFamily: {
        display: ["var(--font-anton)", "sans-serif"],
        body: ["var(--font-manrope)", "sans-serif"],
      },
      boxShadow: {
        "glow-magenta": "0 0 40px rgba(200,55,171,0.45)",
        "glow-magenta-sm": "0 0 20px rgba(200,55,171,0.35)",
        "glow-orange": "0 0 40px rgba(255,77,46,0.45)",
        "glow-orange-sm": "0 0 20px rgba(255,77,46,0.35)",
      },
    },
  },
  plugins: [],
};
export default config;

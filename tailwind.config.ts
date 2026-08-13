import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        lienzo: "#F4F3F0",
        panel: "#FFFFFF",
        tinta: "#14181C",
        acero: "#37536D",
        salvia: "#8E9B7C",
        niebla: "#6E7781"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      },
      borderRadius: { bento: "20px", "bento-lg": "28px" },
      boxShadow: {
        celda: "0 1px 2px rgba(20,24,28,0.05), 0 12px 30px -18px rgba(20,24,28,0.35)"
      },
      keyframes: {
        "onda": {
          "0%,100%": { transform: "scaleY(0.25)" },
          "50%": { transform: "scaleY(1)" }
        },
        "deriva-x": { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } }
      },
      animation: {
        "onda": "onda 1.1s ease-in-out infinite",
        "deriva-x": "deriva-x 34s linear infinite"
      }
    }
  },
  plugins: []
};
export default config;

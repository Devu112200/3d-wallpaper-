import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        void: "#050505",
        electric: "#00D9FF",
        plasma: "#7B61FF",
      },
      boxShadow: {
        glow: "0 0 50px rgba(0,217,255,0.35)",
      },
      backgroundImage: {
        "radial-grid": "radial-gradient(circle at center, rgba(0,217,255,0.18), transparent 30%), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;

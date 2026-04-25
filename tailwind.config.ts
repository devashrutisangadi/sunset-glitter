import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        blush: "#FDF0F5",
        "blush-soft": "#FFFAFC",
        rose: "#C8546E",
        "rose-deep": "#9E4A68",
        sage: "#5A9A7C",
        "sage-soft": "#D8EDE3",
        plum: "#2A1824",
        gold: "#C89040",
        border: "rgba(158, 74, 104, 0.16)"
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        card: "0 18px 45px rgba(42, 24, 36, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;

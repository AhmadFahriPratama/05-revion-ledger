import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#228b22",
        secondary: "#f5fffa",
        accent: "#2f4f4f",
        background: "#faf9f6",
        foreground: "#333333",
      },
    },
  },
  plugins: [],
};

export default config;

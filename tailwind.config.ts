import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#22d3ee",
          accent: "#818cf8",
        },
      },
      boxShadow: {
        focus: "0 0 0 3px rgba(34,211,238,0.45)",
      },
    },
  },
  plugins: [],
};

export default config;

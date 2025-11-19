import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: "#218D8D",
          dark: "#32B8C6",
        },
        background: {
          light: "#FCFCF9",
          dark: "#1F2121",
        },
        surface: {
          light: "#FFFFFF",
          dark: "#262828",
        },
        text: {
          light: "#133C3B",
          dark: "#F5F5F5",
        },
        accent: {
          orange: "#A84B2F",
          red: "#C0152F",
        },
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ec4899",
        secondary: "#3b82f6",
        dark: "#0f172a",
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
      backdropBlur: {
        md: "10px",
      },
    },
  },
  plugins: [],
};

export default config;

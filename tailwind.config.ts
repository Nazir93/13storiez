import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brown: {
          100: "#f7ede2",
          300: "#d6ad90",
          500: "#c77d56", 
          700: "#8c5023", 
        },
      },
    },
  },
  plugins: [],
} satisfies Config;

import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#111827",
        "primary-light": "#374151",
        accent: "#EAB308",
        "bg-main": "#FAFAF9",
        "text-primary": "#030712",
      },
    },
  },
  plugins: [],
};
export default config;

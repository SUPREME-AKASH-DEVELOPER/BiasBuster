import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { table: "#0f0e12", ink: "#1d1420", milk: "#f7f2ec", pink: "#f0bfcf" },
      fontFamily: { sans: ["Gabarito Variable", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;

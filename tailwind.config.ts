import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { sun: "#FFC933", ink: "#1E1238" },
      fontFamily: { sans: ["Gabarito Variable", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;

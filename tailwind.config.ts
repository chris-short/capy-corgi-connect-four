import type { Config } from "tailwindcss";

export default {
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        chewy: ["'Chewy'", "cursive"],
        fredoka: ["'Fredoka'", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;

import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { paper: "#ECEEE6", ink: "#0F1720", signal: "#2F5BFF", amber: "#FFB400", mint: "#BDEFD3" },
    fontFamily: { display: ["var(--font-display)"], body: ["var(--font-body)"] },
  } },
  plugins: [],
} satisfies Config;

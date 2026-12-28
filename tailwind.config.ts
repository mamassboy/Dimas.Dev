import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ice: "var(--ice)", muted: "var(--muted)" } } },
} satisfies Config;

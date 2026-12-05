import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1320px" },
    },
    extend: {
      fontFamily: {
        display: ["'Space Grotesk'", "'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        canvas: "var(--canvas)",
        surface: "var(--surface)",
        "surface-inset": "var(--surface-inset)",
        "ink-primary": "var(--ink-primary)",
        "ink-secondary": "var(--ink-secondary)",
        hairline: "var(--hairline)",
        iris: "var(--iris)",
        amber: "var(--amber)",
        /* Legacy aliases mapped cleanly to Aurora/Velvet palette */
        cream: "#F5F7FF",
        espresso: {
          DEFAULT: "#14162B",
          soft: "#1B1E38",
          charcoal: "#212545",
        },
        marigold: {
          DEFAULT: "#F59E0B",
          gold: "#FBBF24",
        },
        umber: "#4E5370",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      boxShadow: {
        studio: "0 20px 40px -15px rgba(20, 22, 43, 0.08)",
        "studio-dark": "0 22px 50px -15px rgba(5, 6, 15, 0.65)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Schibsted Grotesk Variable"', "system-ui", "sans-serif"],
        body: ['"Schibsted Grotesk Variable"', "system-ui", "sans-serif"],
        accent: ['"Instrument Serif"', "Georgia", "serif"],
      },
      fontSize: {
        ui: ["0.9375rem", { lineHeight: "1.4" }],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          hover: "hsl(var(--primary-hover))",
          pressed: "hsl(var(--primary-pressed))",
          foreground: "hsl(var(--primary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        destructive: "hsl(var(--destructive))",
        eco: {
          gold: "hsl(var(--eco-gold))",
          "gold-deep": "hsl(var(--eco-gold-deep))",
          tint: "hsl(var(--eco-tint))",
          charcoal: "hsl(var(--eco-charcoal))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
      },
    },
  },
} satisfies Config;

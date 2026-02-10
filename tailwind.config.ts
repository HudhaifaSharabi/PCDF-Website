import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-expo)", ...fontFamily.sans],
        body_ar: ["var(--font-din-ar)", ...fontFamily.sans],
        body_en: ["var(--font-din-en)", ...fontFamily.sans],
        sans: ["var(--font-din-en)", ...fontFamily.sans]
      },
      colors: {
        brand: {
          primary: "#17A3DD",
          secondary: "#3A656E"
        },
        primary: "rgb(var(--color-primary-rgb) / <alpha-value>)",
        secondary: "rgb(var(--color-secondary-rgb) / <alpha-value>)",
        bg: "rgb(var(--color-bg-rgb) / <alpha-value>)",
        surface: "rgb(var(--color-surface-rgb) / <alpha-value>)",
        text: "rgb(var(--color-text-rgb) / <alpha-value>)",
        muted: "rgb(var(--color-muted-rgb) / <alpha-value>)",
        border: "rgb(var(--color-border-rgb) / <alpha-value>)",
        danger: "rgb(var(--color-danger-rgb) / <alpha-value>)",
        success: "rgb(var(--color-success-rgb) / <alpha-value>)",
        warning: "rgb(var(--color-warning-rgb) / <alpha-value>)",
        inverse: "rgb(var(--color-text-inverse-rgb) / <alpha-value>)",
        on: {
          primary: "rgb(var(--color-on-primary-rgb) / <alpha-value>)",
          secondary: "rgb(var(--color-on-secondary-rgb) / <alpha-value>)"
        }
      },
      backgroundImage: {
        "hero-pattern":
          "linear-gradient(135deg, rgb(var(--color-primary-rgb) / 0.85) 0%, rgb(var(--color-secondary-rgb) / 0.85) 100%)"
      },
      boxShadow: {
        glow: "0 20px 60px rgb(var(--color-primary-rgb) / 0.25)"
      }
    }
  },
  plugins: []
};

export default config;

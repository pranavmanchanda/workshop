import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Geist", "system-ui", "-apple-system", "sans-serif"],
        mono: ["Geist Mono", "ui-monospace", "monospace"],
      },
      colors: {
        blue: {
          50: "#e8f5ff",
          100: "#ceecff",
          400: "#40a0ff",
          500: "#036fe3",
          600: "#0059c8",
          700: "#0041ab",
          900: "#002a8e",
        },
        green: {
          50: "#eaf9e8",
          100: "#cdf3c6",
          500: "#008539",
          600: "#006d23",
          700: "#00550c",
        },
        red: {
          50: "#fff2f2",
          100: "#ffe0e0",
          500: "#bd002a",
          600: "#990017",
        },
        warning: {
          50: "#fff2e4",
          100: "#fde5c0",
          500: "#b78300",
        },
        purple: {
          50: "#f7f2ff",
          100: "#ede3ff",
          400: "#8553e7",
          500: "#6c3ecf",
          600: "#5127b5",
        },
        neutral: {
          0: "#ffffff",
          50: "#f7f9fa",
          100: "#e7ebee",
          200: "#cfd9e0",
          300: "#aec1cc",
          500: "#67728a",
          600: "#5a657c",
          700: "#414d63",
          800: "#1b273a",
          900: "#111b2b",
        },
        focus: {
          default: "#98cbff",
          error: "#ffb1b2",
        },
      },
      borderRadius: {
        DEFAULT: "0.375rem",
      },
      boxShadow: {
        default:
          "0px 6px 12px -2px rgba(25,37,50,0.10), 0px 3px 7px -3px rgba(25,37,50,0.10), 0px 0px 0px 1px rgba(25,37,50,0.10)",
        menu: "0px 8px 16px -8px rgba(25,37,50,0.20), 0px -6px 16px -6px rgba(25,37,50,0.03), 0px 0px 0px 1px rgba(25,37,50,0.10)",
      },
    },
  },
  plugins: [],
};

export default config;

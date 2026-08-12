import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#101828",
          800: "#1D2939",
          600: "#475467",
          500: "#667085",
        },
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#2563eb",
          600: "#1d4ed8",
          700: "#1e40af",
        },
        profit: {
          50: "#ecfdf3",
          500: "#12b76a",
          700: "#047857",
        },
        line: "#E4E7EC",
        surface: "#F8FAFC",
      },
      boxShadow: {
        soft: "0 18px 45px rgba(16, 24, 40, 0.08)",
        card: "0 1px 2px rgba(16, 24, 40, 0.05), 0 10px 24px rgba(16, 24, 40, 0.06)",
      },
      borderRadius: {
        "2xl": "1rem",
      },
      fontSize: {
        xs: ["0.8125rem", { lineHeight: "1.25rem" }],
        sm: ["0.9375rem", { lineHeight: "1.5rem" }],
        base: ["1.0625rem", { lineHeight: "1.75rem" }],
        lg: ["1.1875rem", { lineHeight: "1.875rem" }],
        xl: ["1.3125rem", { lineHeight: "2rem" }],
        "2xl": ["1.5625rem", { lineHeight: "2.125rem" }],
        "3xl": ["2rem", { lineHeight: "2.375rem" }],
        "4xl": ["2.5rem", { lineHeight: "2.75rem" }],
        "5xl": ["3.25rem", { lineHeight: "1.1" }],
        "6xl": ["4rem", { lineHeight: "1.05" }],
      },
    },
  },
  plugins: [],
};

export default config;

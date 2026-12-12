import type { Config } from "tailwindcss";

// Escala "steel": azul acero desaturado sobrio y elegante para avisos/estados secundarios.
// Reemplaza ambar/amarillo/naranja estridentes en toda la plataforma.
const steel = {
  50: "#F4F7FA",
  100: "#E6ECF2",
  200: "#CCD8E3",
  300: "#A9BBCC",
  400: "#7F97AE",
  500: "#5B7590",
  600: "#475D75",
  700: "#3A4C60",
  800: "#2E3C4C",
  900: "#233040",
  950: "#151D27",
};

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: "var(--card)",
        "card-foreground": "var(--card-foreground)",
        border: "var(--border)",
        navy: {
          50: "#EEF4F8",
          100: "#D7E4EE",
          200: "#AFC7DA",
          300: "#7FA4C0",
          400: "#4F7FA3",
          500: "#2C6188",
          600: "#164B72",
          700: "#0A3D61",
          800: "#003456",
          900: "#002B49", // HERA Apparel Brand Navy
          950: "#001A2C",
        },
        steel,
        // Al mapear amber, yellow y orange a steel, eliminamos automáticamente cualquier tono chillante
        amber: steel,
        yellow: steel,
        orange: steel,
        primary: {
          DEFAULT: "#002B49",
          foreground: "#ffffff",
          hover: "#003456",
          light: "#164B72",
        },
        secondary: {
          DEFAULT: "#001A2C",
          foreground: "#ffffff",
        },
        accent: {
          DEFAULT: "#002B49",
          foreground: "#ffffff",
        },
      },
      boxShadow: {
        card: "0 1px 3px 0 rgb(0 43 73 / 0.05), 0 1px 2px -1px rgb(0 43 73 / 0.05)",
        "card-hover": "0 4px 20px -2px rgb(0 43 73 / 0.08), 0 2px 6px -1px rgb(0 43 73 / 0.04)",
        overlay: "0 12px 40px -8px rgb(0 43 73 / 0.18), 0 2px 6px rgb(0 43 73 / 0.06)",
        "inset-hairline": "inset 0 1px 0 rgb(255 255 255 / 0.06)",
      },
      borderRadius: {
        control: "0.5rem",
        card: "0.875rem",
        panel: "1.25rem",
      },
      transitionTimingFunction: {
        hera: "cubic-bezier(0.32, 0.72, 0, 1)",
        "hera-out": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;

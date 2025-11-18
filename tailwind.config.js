/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./pages/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0b0f19",
        surface: "#111827",
        muted: "#94a3b8",
        primary: {
          DEFAULT: "#60a5fa",
          foreground: "#0b0f19"
        }
      },
      boxShadow: {
        soft: "0 4px 24px rgba(0,0,0,0.35)",
      },
      borderRadius: {
        xl: "14px"
      }
    },
  },
  plugins: [],
};

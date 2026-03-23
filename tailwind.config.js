/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",

        primary: "var(--primary)", // charcoal
        secondary: "var(--secondary)", // gold

        charcoal: "#111111",
        gold: "#D4AF37",
        lightgray: "#F5F5F5",
        white: "#FFFFFF",
      },
    },
  },
  plugins: [],
};

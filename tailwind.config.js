/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        syne: ["Syne", "sans-serif"],
        mono: ["Space Mono", "monospace"],
      },
      colors: {
        green: {
          matrix: "#5fffb0",
        },
        dark: {
          base: "#0a0a0a",
          card: "#0f0f0f",
          border: "#1a1a1a",
        },
      },
    },
  },
  plugins: [],
};

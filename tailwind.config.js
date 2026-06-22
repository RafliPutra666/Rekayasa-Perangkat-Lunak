/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: "#FFF0F3",
        "pink-soft": "#FFACC7",
        "brand-rose": "#C9748F",
        ivory: "#F5E6D3",
        mauve: "#8B5E6B",
        parchment: "#FFFDF7"
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"]
      }
    },
  },
  plugins: [],
}

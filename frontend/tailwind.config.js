/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        slide: {
          "0%": { transform: "translateX(0%)" },
          "33%": { transform: "translateX(0%)" },
          "66%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(-200%)" },
        },
      },
      animation: {
        slide: "slide 12s infinite",
      },
    },
  },
  plugins: [],
};

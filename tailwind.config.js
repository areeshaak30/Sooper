/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        mainPink: "#F8DAC2",
        chocalate: "#5C2314",
      },
      fontFamily: {
        baloo2: ["Baloo2", "sans-serif"],
      },
    },
  },
  plugins: [],
};

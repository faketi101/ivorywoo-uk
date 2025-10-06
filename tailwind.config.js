/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0036d6",
      },
      fontFamily: {
        silka: ["Silka", "sans-serif"],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        parchment: "#F4EBD0",
        noir: "#050505",
        tarantino: "#E1AD01",
        burnt: "#D45D22",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['PPEditola', 'serif'], // Or any premium-looking serif
      },
    },
  },
  plugins: [],
};
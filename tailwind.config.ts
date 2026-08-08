/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        neo: { bg: "#0a0a1a", cyan: "#00f0ff", purple: "#7b2fff", text: "#a0a0b0" }
      }
    }
  },
  plugins: []
};

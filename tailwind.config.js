/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        tableColor: {
          header: '#DCDCDC',
          row: '#F9F9FB',
        }
      }
    },
  },
  plugins: [],
}
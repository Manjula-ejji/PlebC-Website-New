/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        din: ['"din-next-w01-light"', 'Barlow', 'sans-serif'],
        helvetica: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        palatino: ['"Palatino Linotype"', 'Palatino', 'serif'],
      },
      colors: {
        plebc: {
          dark: '#141414',
          gray: '#2a2a2a',
          lightgray: '#707070',
          border: '#e8e6e6',
          bgLight: '#fcfcfc',
        }
      }
    },
  },
  plugins: [],
}

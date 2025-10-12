/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}', './App.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#7C5CFF',
        secondary: '#C5B8FF',
        surface: '#F5F3FF',
        accent: '#9E8BFF'
      }
    }
  },
  plugins: []
};

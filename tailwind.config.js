/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          500: '#6366f1',
          600: '#4f46e5'
        },
        secondary: {
          50: '#f5f3ff',
          500: '#a855f7',
          600: '#9333ea'
        }
      },
      shadowColor: {
        card: '#000000'
      }
    }
  },
  plugins: []
}
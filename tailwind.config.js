/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#0ea5e9',
        'brand-red': '#dc2626',
        'brand-yellow': '#fbbf24',
        'brand-gray': '#6b7280',
        'dark-blue': '#1e3a8a',
        'night-blue': '#0f172a'
      },
      fontFamily: {
        'sans': ['Arial', 'sans-serif']
      }
    },
  },
  plugins: [],
}
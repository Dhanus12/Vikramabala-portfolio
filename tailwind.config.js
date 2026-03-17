/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#0f0f11',
          light: '#ffffff',
          accent: '#7b61ff',
          accentDark: '#5c41e0',
        }
      }
    },
  },
  plugins: [],
}

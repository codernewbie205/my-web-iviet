/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        iviet: {
          blue: {
            50: '#f0f7ff',
            100: '#e0effe',
            500: '#3b82f6',
            600: '#1d4ed8',
            700: '#1e40af',
            800: '#1e3a8a',
          }
        }
      },
      fontFamily: {
        sans: ['Be Vietnam Pro', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

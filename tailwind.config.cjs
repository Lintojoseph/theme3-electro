/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        electroYellow: '#fed700',
        electroDark: '#333e48',
        electroLight: '#f5f5f5',
        electroGray: '#8f8f8f',
        electroBlue: '#3185fc'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

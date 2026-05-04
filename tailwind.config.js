/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        richBlack: '#0b0b0d',
        gold: '#d4af37',
        deepRed: '#7a0f1f',
        wealthGreen: '#1f7a4d',
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

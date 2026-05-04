/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        richBlack: '#0b0b0d',
        surface: '#131316',
        surfaceHigh: '#1c1c21',
        gold: '#d4af37',
        goldLight: '#e8c84a',
        deepRed: '#7a0f1f',
        deepRedLight: '#9b1528',
        wealthGreen: '#1f7a4d',
        wealthGreenLight: '#28a066',
        muted: 'rgba(255,255,255,0.55)',
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 16px 0 rgba(0,0,0,0.45)',
        glow: '0 0 24px 0 rgba(212,175,55,0.18)',
      },
    },
  },
  plugins: [],
}

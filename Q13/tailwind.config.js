/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        canvas: '#EAE7DF',
        paper: '#FAF9F6',
        ink: '#1C1B19',
        muted: '#5C5952',
        sticky: {
          yellow: '#FCE073',
          lavender: '#D5BAFF',
          mint: '#BEEFD0',
          sky: '#BCE2FF',
          blush: '#FFD2E8',
          peach: '#FFD7A8',
          lime: '#D9F398',
        },
      },
      boxShadow: {
        note: '0 10px 26px -8px rgba(28, 27, 25, 0.14), 0 2px 6px -1px rgba(28, 27, 25, 0.06)',
        pill: '0 6px 20px -4px rgba(28, 27, 25, 0.10)',
        sticker: '0 4px 10px rgba(28, 27, 25, 0.10)',
      },
    },
  },
  plugins: [],
};

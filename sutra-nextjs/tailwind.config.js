/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // RTNW Core Palette
        // Defined as RGB channels so Tailwind can apply opacity modifiers
        // e.g. bg-navy/50, text-teal/30, border-teal/20 all work correctly
        navy: {
          DEFAULT: '#0A1628',
          mid: '#112240',
        },
        teal: {
          DEFAULT: '#4A7CF5',
          light: '#93B8FB',
        },
        amber: {
          DEFAULT: '#F4A261',
          light: '#FFCBA4',
        },
        sky: {
          600: '#2D5BD4',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up':  'fadeUp 0.5s ease-out forwards',
        'fade-in':  'fadeIn 0.4s ease-out forwards',
        'spin-slow': 'spin 2s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

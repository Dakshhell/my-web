/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#F3F7FA',
          100: '#E6EFF5',
          200: '#C8DBE8',
          300: '#9EBDD3',
          400: '#5E8FAC',
          500: '#2B6E94',
          600: '#1D5B7F',
          700: '#17618A',
          800: '#123B5D',
          900: '#0F2D46',
          950: '#081C2D',
        },
        gold: {
          DEFAULT: '#C6A45C',
          100: '#F7F0DF',
          200: '#EEE0BE',
          300: '#DFC58B',
          400: '#D2B06F',
          500: '#C6A45C',
          600: '#A9853F',
          700: '#86682F',
        },
        mist: '#F4F7FA',
        ink: '#17212B',
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
      },
      boxShadow: {
        gold: '0 18px 40px -20px rgba(198, 164, 92, 0.65)',
      },
      letterSpacing: {
        luxe: '0.22em',
      },
    },
  },
  plugins: [],
};

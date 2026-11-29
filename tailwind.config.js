/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Poppins',
          'Noto Sans Devanagari',
          'Noto Sans Telugu',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
      },
      colors: {
        forest: {
          50: '#f0f7f2',
          100: '#dcefe1',
          200: '#bbdfc7',
          300: '#8fc7a3',
          400: '#5fa97c',
          500: '#3d8b5f',
          600: '#2d6f4b',
          700: '#25593d',
          800: '#1f4833',
          900: '#14532d',
          950: '#0a2e18',
        },
        leaf: {
          50: '#f2fbe9',
          100: '#e3f6cd',
          200: '#c9ee9f',
          300: '#a5e065',
          400: '#80cc31',
          500: '#61ad17',
          600: '#4a8a10',
          700: '#3a6811',
          800: '#305215',
          900: '#294716',
        },
        cream: {
          50: '#fffdf7',
          100: '#fdf8e8',
          200: '#f9efc7',
          300: '#f3e09b',
          400: '#ecaa61',
          500: '#e08a3c',
          600: '#c96b2c',
          700: '#a55024',
          800: '#854022',
          900: '#6d351e',
        },
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(20, 83, 45, 0.12)',
        card: '0 2px 12px -2px rgba(20, 83, 45, 0.10)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.4s ease-out both',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};

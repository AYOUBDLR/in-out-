/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FFF0F2',
          100: '#FFD9DF',
          200: '#FFB3BF',
          500: '#E31937',
          600: '#C4122D',
          700: '#9E0D23',
          800: '#7D0A1B',
        },
        gold: {
          400: '#FACC15',
          500: '#EAB308',
        },
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.9' },
        },
      },
      animation: {
        breathe: 'breathe 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

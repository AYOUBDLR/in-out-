/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FEF2F2',
          100: '#FDE3E3',
          200: '#FAC5C5',
          500: '#D91E2A',
          600: '#B91621',
          700: '#99111B',
          800: '#7D0F17',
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

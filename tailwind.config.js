/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FDF2F4',
          100: '#FCE1E6',
          200: '#F8BCC6',
          500: '#C8102E',
          600: '#AE0D27',
          700: '#8E0A20',
          800: '#730819',
        },
        denim: {
          600: '#1E3A5F',
          700: '#152B44',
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

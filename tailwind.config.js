/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wood: {
          100: '#E6D3B3',
          300: '#C29B62',
          500: '#8c593b',
          700: '#5A3A1B',
          900: '#2E1E0E',
        },
        teal: {
          light: '#2dd4bf',
          DEFAULT: '#0d9488',
          dark: '#0f766e',
        },
        charcoal: {
          light: '#4b5563',
          DEFAULT: '#374151',
          dark: '#1f2937',
        },
        gold: {
          DEFAULT: '#d4af37',
          hover: '#bda030',
        },
        cream: {
          DEFAULT: '#fdfbf7',
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable dark mode with class strategy
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#9A0F0F',
          50: '#FCE8E8',
          100: '#F9D1D1',
          200: '#F3A3A3',
          300: '#ED7575',
          400: '#E74747',
          500: '#7B0C0C',
          600: '#9A0F0F',
          700: '#5C0909',
          800: '#3D0606',
          900: '#1E0303',
        },
        // Define semantic color tokens
        primary: {
          DEFAULT: 'var(--color-primary)',
          light: 'var(--color-primary-light)',
          dark: 'var(--color-primary-dark)',
        },
        surface: {
          DEFAULT: 'var(--color-surface)',
          hover: 'var(--color-surface-hover)',
          active: 'var(--color-surface-active)',
        },
        text: {
          DEFAULT: 'var(--color-text)',
          muted: 'var(--color-text-muted)',
          inverted: 'var(--color-text-inverted)',
        },
        border: {
          DEFAULT: 'var(--color-border)',
          active: 'var(--color-border-active)',
        },
      },
      backgroundColor: {
        card: 'var(--color-card)',
        'card-hover': 'var(--color-card-hover)',
      },
      // Add shadows that work in both light and dark modes
      boxShadow: {
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
      },
    },
  },
  plugins: [],
}

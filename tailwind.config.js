/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f6ff',
          100: '#e0ecff',
          200: '#c1daff',
          300: '#93c0ff',
          400: '#5e9eff',
          500: '#3b77fa',
          600: '#1f54f0',
          700: '#1a44dd',
          800: '#1c38b3',
          900: '#1c348d',
          950: '#152157',
        },
        secondary: {
          50: '#fefae7',
          100: '#fdf5c2',
          200: '#fbe988',
          300: '#f9d743',
          400: '#f7c11e',
          500: '#efaa0d',
          600: '#d08509',
          700: '#ab6109',
          800: '#8c4d0e',
          900: '#754010',
          950: '#432306',
        },
        success: {
          50: '#f0fdf4',
          500: '#22c55e',
          700: '#15803d',
        },
        warning: {
          50: '#fffbeb',
          500: '#f59e0b',
          700: '#b45309',
        },
        error: {
          50: '#fef2f2',
          500: '#ef4444',
          700: '#b91c1c',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
  darkMode: 'class',
};
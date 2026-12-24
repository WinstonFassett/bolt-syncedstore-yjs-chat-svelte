/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#404040',
          700: '#262626',
          800: '#171717',
          900: '#121212',
          950: '#0a0a0a',
        },
        dark: {
          100: '#171717',
          200: '#202020',
          300: '#2b2b2b',
          400: '#404040',
          500: '#525252',
          600: '#6b6b6b',
          700: '#929292',
          800: '#adadad',
          900: '#efefef',
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('daisyui')
  ],
}
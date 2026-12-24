/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f6ff',
          100: '#ddebfe',
          200: '#bbd7fb',
          300: '#8cbbf8',
          400: '#5e9ef3',
          500: '#3a83e4',
          600: '#286bc3',
          700: '#1f58a3',
          800: '#1a467f',
          900: '#19365d',
          950: '#102138',
        },
        gray: {
          50: '#f4f6fa',
          100: '#eaeef5',
          200: '#dbe0eb',
          300: '#c0c8d8',
          400: '#818da7',
          500: '#606c85',
          600: '#495369',
          700: '#343d51',
          800: '#20293c',
          900: '#131a2a',
          950: '#0a0f1a',
        },
        dark: {
          100: '#070d1c',
          200: '#0d1528',
          300: '#17223b',
          400: '#243251',
          500: '#37496c',
          600: '#7080a4',
          700: '#98a6c3',
          800: '#bcc6dc',
          900: '#e8edf7',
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
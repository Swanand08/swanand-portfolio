/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark': '#0a0a0a',
        'dark-surface': '#141414',
        'dark-secondary': '#1f1f1f',
        'accent': '#0066ff',
        'accent-hover': '#0052cc',
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#e5e5e5',
            a: {
              color: '#0066ff',
              '&:hover': {
                color: '#0052cc',
              },
            },
          },
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
};

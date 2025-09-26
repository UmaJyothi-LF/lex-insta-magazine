/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'warm-white': '#FAF9F6',
        'frosted-gray': '#F3F3F7',
        'electric-teal': '#23E2C8',
        'terracotta': '#E66B34',
        'charcoal': '#222224',
        'detail-gold': '#F2C572',
        'ui-blue': '#1640D6',
      },
      fontFamily: {
        sans: ['system-ui', 'sans-serif'],
      },
      animation: {
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
};
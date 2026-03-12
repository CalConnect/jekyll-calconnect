/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './_layouts/**/*.html',
    './_includes/**/*.html',
    './example/**/*.html',
    './example/**/*.md',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        brand: {
          primary: '#7c3aed',
          secondary: '#a78bfa',
          accent: '#f59e0b',
        },
      },
      spacing: {
        header: '4rem',
        sidebar: '280px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};

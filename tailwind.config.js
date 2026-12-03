/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Text', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'SF Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        canvas: {
          dark: '#0F1117',
          light: '#F8FAFC',
        },
        surface: {
          dark: '#161922',
          light: '#FFFFFF',
        },
        elevated: {
          dark: '#1C202B',
          light: '#F1F5F9',
        },
        hairline: {
          dark: '#262B38',
          light: '#E2E8F0',
        },
      },
    },
  },
  plugins: [],
};

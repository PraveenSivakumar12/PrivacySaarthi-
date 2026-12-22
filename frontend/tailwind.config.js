/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f9',
          100: '#dce5f2',
          200: '#b9cbe5',
          300: '#8da9d4',
          400: '#5d81be',
          500: '#3b60a3',
          600: '#2b4a86',
          700: '#233b6c',
          800: '#1b2e55',
          900: '#0f1e3a',
          950: '#091326',
        },
        teal: {
          50: '#effcfb',
          100: '#d7f7f3',
          200: '#b3efe8',
          300: '#7ee1d7',
          400: '#42cabe',
          500: '#1ea89e',
          600: '#148780',
          700: '#146c67',
          800: '#155653',
          900: '#164846',
          950: '#072a29',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(15, 30, 58, 0.06), 0 6px 16px rgba(15, 30, 58, 0.04)',
        'card-hover': '0 4px 12px rgba(15, 30, 58, 0.08), 0 12px 24px rgba(15, 30, 58, 0.06)',
      },
    },
  },
  plugins: [],
};

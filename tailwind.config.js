/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#f5f6f8',
          100: '#e8eaef',
          200: '#cfd4dd',
          300: '#a8b1c0',
          400: '#7b8599',
          500: '#5a6577',
          600: '#414b5c',
          700: '#2f3847',
          800: '#1e2532',
          900: '#131822',
          950: '#0a0d13',
        },
        gold: {
          50: '#fbf7ee',
          100: '#f5ecd2',
          200: '#ead7a3',
          300: '#ddbd6e',
          400: '#d4a649',
          500: '#c08f2e',
          600: '#a37224',
          700: '#825620',
          800: '#6b4520',
          900: '#5a3a1f',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-in': 'slideIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-32px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};

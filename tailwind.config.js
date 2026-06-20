/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },

      colors: {
        navy: {
          950: '#03060f',
          900: '#060b18',
          800: '#080d1a',
          700: '#0a0f1e',
          600: '#0d1526',
        },
      },

      screens: {
        xs: '480px',
      },

      backgroundSize: {
        '200': '200% auto',
      },

      animation: {
        'spin-slow':    'spin 14s linear infinite',
        'spin-reverse': 'spinReverse 20s linear infinite',
        'pulse-glow':   'pulseGlow 3s ease-in-out infinite',
        float:          'float 6s ease-in-out infinite',
        shimmer:        'shimmer 3s linear infinite',
      },

      keyframes: {
        spinReverse: {
          from: { transform: 'rotate(360deg)' },
          to:   { transform: 'rotate(0deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%':      { opacity: '0.65', transform: 'scale(1.06)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition:  '200% center' },
        },
      },
    },
  },
  plugins: [],
};

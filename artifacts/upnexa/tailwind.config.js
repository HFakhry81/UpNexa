/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEECFF',
          100: '#E4E1FF',
          200: '#C9C3FF',
          300: '#A9A0FF',
          400: '#8B7CFF',
          500: '#786BFF',
          600: '#5B4DFF',
          700: '#4A3EDB',
          800: '#3B31B0',
          900: '#2C2580',
          950: '#1A164D',
        },
        ink: {
          50: '#F7F8FA',
          100: '#EFF1F4',
          200: '#E2E5EA',
          300: '#C7CCD4',
          400: '#9AA1AD',
          500: '#666666',
          600: '#4B515B',
          700: '#333842',
          // Purple-tinted darks — used in dark mode
          800: '#2A2260',
          900: '#1E175A',
          950: '#160E45',  // vivid medium-purple (matches App.tsx canvas base)
        },
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        cairo: ['Cairo', 'Tajawal', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'tightish': '-0.02em',
        'tighter2': '-0.04em',
      },
      lineHeight: {
        'display': '1.55',
        'golden': '1.618',
      },
      fontSize: {
        'display-xl': ['clamp(2.75rem, 6vw, 5.5rem)', { lineHeight: '1.5', letterSpacing: '-0.04em' }],
        'display-lg': ['clamp(2.25rem, 5vw, 4rem)', { lineHeight: '1.55', letterSpacing: '-0.035em' }],
        'display-md': ['clamp(1.875rem, 4vw, 3rem)', { lineHeight: '1.55', letterSpacing: '-0.03em' }],
      },
      boxShadow: {
        'soft': '0 1px 2px rgba(17,17,17,0.04), 0 8px 24px -12px rgba(17,17,17,0.12)',
        'lift': '0 2px 4px rgba(17,17,17,0.04), 0 24px 48px -20px rgba(91,77,255,0.25)',
        'glow': '0 0 0 1px rgba(91,77,255,0.06), 0 20px 60px -20px rgba(91,77,255,0.35)',
        'glow-purple': '0 0 80px -20px rgba(91,77,255,0.5), 0 0 160px -40px rgba(120,107,255,0.3)',
        'card-dark': '0 1px 0 rgba(255,255,255,0.10) inset, 0 20px 40px -20px rgba(0,0,0,0.4)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      backgroundImage: {
        'grid-light': "linear-gradient(to right, rgba(17,17,17,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.04) 1px, transparent 1px)",
        'grid-dark': "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'aurora': {
          '0%':   { transform: 'translate(0,0) scale(1)' },
          '33%':  { transform: 'translate(3%, -4%) scale(1.08)' },
          '66%':  { transform: 'translate(-3%, 3%) scale(0.96)' },
          '100%': { transform: 'translate(0,0) scale(1)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        'shimmer': { '100%': { transform: 'translateX(100%)' } },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.6' },
          '50%':      { opacity: '1' },
        },
      },
      animation: {
        'fade-up':    'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both',
        'aurora':     'aurora 18s ease-in-out infinite',
        'float':      'float 7s ease-in-out infinite',
        'shimmer':    'shimmer 2.5s infinite',
        'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

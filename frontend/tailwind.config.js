/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand greens — premium monochromatic green system
        forest: {
          DEFAULT: '#0F3D2A',
          50: '#EDF6F1',
          100: '#DCEEE4',
          200: '#B9DCC9',
          300: '#8FC4A9',
          400: '#5FA583',
          500: '#2E9163',
          600: '#1B6B47',
          700: '#0F3D2A',
          800: '#0A2C1F',
          900: '#051711',
        },
        primary: {
          DEFAULT: '#1B6B47',
          50: '#EDF6F1',
          100: '#DCEEE4',
          200: '#B9DCC9',
          300: '#8FC4A9',
          400: '#5FA583',
          500: '#2E9163',
          600: '#1B6B47',
          700: '#0F3D2A',
          800: '#0A2C1F',
          900: '#051711',
        },
        // Soft / secondary greens
        mint: {
          DEFAULT: '#7CC5A0',
          light: '#A8DCC4',
          dark: '#4E9E77',
        },
        pale: {
          DEFAULT: '#E6F4EC',
          50: '#F2F9F5',
          100: '#E6F4EC',
          200: '#CDE8D8',
          300: '#B0D9C1',
          400: '#8FC4A9',
          500: '#7CC5A0',
        },
        // Neutrals
        charcoal: {
          DEFAULT: '#111C16',
          50: '#F7F9F8',
          100: '#EEF2F0',
          200: '#E3EAE6',
          300: '#CBD8D0',
          400: '#93A69B',
          500: '#5F6F66',
          600: '#44544B',
          700: '#33423A',
          800: '#1E2B24',
          900: '#111C16',
        },
        background: {
          DEFAULT: '#F4F7F5',
          dark: '#0B1410',
        },
        card: {
          DEFAULT: '#FFFFFF',
          dark: '#13201A',
        },
        elevated: {
          DEFAULT: '#FFFFFF',
          dark: '#1A2A22',
        },
        border: {
          DEFAULT: '#E3EAE6',
          dark: '#24352C',
        },
        // Semantic colors
        success: {
          DEFAULT: '#2E9163',
          light: '#E6F4EC',
          dark: '#1B6B47',
        },
        warning: {
          DEFAULT: '#D9A03F',
          light: '#FBF1DC',
          dark: '#8A6420',
        },
        danger: {
          DEFAULT: '#C2554D',
          light: '#F7E3E1',
          dark: '#8F3A34',
        },
        info: {
          DEFAULT: '#3E7C8F',
          light: '#E2EEF1',
          dark: '#2A5563',
        },
        // AI accent
        ai: {
          DEFAULT: '#5FA583',
          light: '#E6F4EC',
          dark: '#1B6B47',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.25rem',
        md: '0.625rem',
        sm: '0.5rem',
        full: '9999px',
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgba(15, 61, 42, 0.05)',
        card: '0 1px 2px 0 rgba(15, 61, 42, 0.04), 0 1px 3px 0 rgba(15, 61, 42, 0.06)',
        elevated: '0 8px 24px -6px rgba(15, 61, 42, 0.12), 0 2px 6px -2px rgba(15, 61, 42, 0.06)',
        lift: '0 4px 6px -1px rgba(15, 61, 42, 0.08), 0 2px 4px -1px rgba(15, 61, 42, 0.04)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms ease-out',
        'fade-up': 'fadeUp 250ms ease-out both',
        'slide-in': 'slideIn 250ms ease-out',
        'slide-in-right': 'slideInRight 280ms cubic-bezier(0.32, 0.72, 0, 1) both',
        'scale-in': 'scaleIn 180ms ease-out',
        'bell-ring': 'bellRing 600ms ease-in-out',
        'shimmer': 'shimmer 1.6s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0.4' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.98)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        bellRing: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '15%': { transform: 'rotate(14deg)' },
          '30%': { transform: 'rotate(-12deg)' },
          '45%': { transform: 'rotate(9deg)' },
          '60%': { transform: 'rotate(-6deg)' },
          '75%': { transform: 'rotate(3deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
      },
    },
  },
  plugins: [],
};

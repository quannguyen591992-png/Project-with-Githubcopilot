/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'primary': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        'secondary': ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        cinema: {
          primary: '#e50914',
          'primary-dark': '#b20710',
          'primary-light': '#ff4757',
          secondary: '#f39c12',
          'secondary-dark': '#e67e22',
          dark: '#0c0c0c',
          'dark-light': '#1a1a1a',
          'dark-medium': '#2d2d2d',
          gray: '#404040',
          'gray-light': '#666666',
          'gray-lighter': '#999999',
          'off-white': '#f8f9fa',
        },
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#e50914',
          700: '#b20710',
          800: '#991b1b',
          900: '#7f1d1d',
          950: '#450a0a',
        },
        secondary: {
          50: '#fefbf3',
          100: '#fef4e6',
          200: '#fde8cc',
          300: '#fbd79f',
          400: '#f8c472',
          500: '#f39c12',
          600: '#e67e22',
          700: '#d68910',
          800: '#b8860b',
          900: '#9a6c0a',
          950: '#7a5208',
        },
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
          950: '#030712',
        },
      },
      backgroundImage: {
        'gradient-cinema': 'linear-gradient(135deg, #e50914 0%, #b20710 100%)',
        'gradient-cinema-light': 'linear-gradient(135deg, #ff4757 0%, #e50914 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #f39c12 0%, #e67e22 100%)',
        'gradient-dark': 'linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 100%)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      boxShadow: {
        'cinema-sm': '0 2px 4px rgba(0, 0, 0, 0.1)',
        'cinema-md': '0 4px 12px rgba(0, 0, 0, 0.15)',
        'cinema-lg': '0 8px 32px rgba(0, 0, 0, 0.2)',
        'cinema-xl': '0 20px 60px rgba(0, 0, 0, 0.3)',
        'glow-red': '0 0 20px rgba(229, 9, 20, 0.5)',
        'glow-orange': '0 0 20px rgba(243, 156, 18, 0.5)',
      },
      animation: {
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-down': 'slideDown 0.6s ease-out forwards',
        'slide-left': 'slideLeft 0.6s ease-out forwards',
        'slide-right': 'slideRight 0.6s ease-out forwards',
        'fade-scale': 'fadeScale 0.6s ease-out forwards',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 1.5s infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeScale: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200px 0' },
          '100%': { backgroundPosition: 'calc(200px + 100%) 0' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },
      aspectRatio: {
        '2/3': '2 / 3',
        '3/4': '3 / 4',
        '16/10': '16 / 10',
      },
      backdropBlur: {
        xs: '2px',
      },
      borderRadius: {
        'none': '0',
        'sm': '0.375rem',
        'md': '0.5rem',
        'lg': '0.75rem',
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '900': '900ms',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      addUtilities({
        '.text-cinema-gradient': {
          background: 'linear-gradient(135deg, #e50914 0%, #b20710 100%)',
          '-webkit-background-clip': 'text',
          'background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
        },
        '.glass-effect': {
          'backdrop-filter': 'blur(10px)',
          '-webkit-backdrop-filter': 'blur(10px)',
          'background': 'rgba(255, 255, 255, 0.1)',
          'border': '1px solid rgba(255, 255, 255, 0.2)',
        },
        '.scrollbar-hide': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
          '&::-webkit-scrollbar': {
            'display': 'none'
          }
        },
      })
    }
  ],
}

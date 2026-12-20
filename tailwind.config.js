/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FAF6F0',
          50: '#FDFBF8',
          100: '#FAF6F0',
          200: '#F2EAE0',
          300: '#E7DACB',
        },
        blush: {
          DEFAULT: '#F3D5D0',
          light: '#F9E8E5',
          soft: '#F3D5D0',
          deep: '#E2B4AD',
        },
        cocoa: {
          DEFAULT: '#3A2618',
          light: '#644937',
          muted: '#7B6251',
          dark: '#28180E',
        },
        gold: {
          DEFAULT: '#C59B6D',
          light: '#D9BA95',
          deep: '#A77D50',
          soft: '#EFE3D2',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(58, 38, 24, 0.10)',
        card: '0 16px 40px -16px rgba(58, 38, 24, 0.14)',
        glow: '0 12px 28px -8px rgba(197, 155, 109, 0.45)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.65s ease-out both',
        fadeIn: 'fadeIn 0.25s ease-out both',
        slideInRight: 'slideInRight 0.32s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};

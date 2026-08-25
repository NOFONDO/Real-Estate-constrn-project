/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#0B2E1B',
          900: '#0F3D22',
          800: '#14532D',
          700: '#166534',
          600: '#1B7A3E',
          500: '#22C55E',
          100: '#E6F2EA',
          50: '#F2F8F4',
        },
        stone: {
          900: '#1C1F1D',
          600: '#4B534D',
          500: '#6B726C',
          300: '#C7CCC7',
          200: '#E4E7E2',
          100: '#F4F5F2',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        blueprint:
          'linear-gradient(rgba(20,83,45,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(20,83,45,0.06) 1px, transparent 1px)',
      },
      backgroundSize: {
        blueprint: '32px 32px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,61,34,0.06), 0 8px 24px -8px rgba(15,61,34,0.12)',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

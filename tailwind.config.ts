import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFDF7',
          100: '#FDF8F0',
          200: '#FAF5EB',
          300: '#F5EDD8',
          400: '#EDE0C0',
          500: '#E5D3A8',
        },
        'deep-red': {
          DEFAULT: '#8B1A1A',
          50: '#FDF2F2',
          100: '#F8D4D4',
          200: '#F0A8A8',
          300: '#D45A5A',
          400: '#B33333',
          500: '#8B1A1A',
          600: '#6B1414',
          700: '#4D0F0F',
          800: '#330A0A',
          900: '#1A0505',
        },
        charcoal: {
          DEFAULT: '#1A1A1A',
          50: '#F5F5F5',
          100: '#E0E0E0',
          200: '#C0C0C0',
          300: '#808080',
          400: '#4D4D4D',
          500: '#2D2D2D',
          600: '#1A1A1A',
          700: '#141414',
          800: '#0D0D0D',
          900: '#050505',
        },
        golden: {
          DEFAULT: '#B8860B',
          50: '#FFF8E1',
          100: '#FFECB3',
          200: '#FFD54F',
          300: '#D4A843',
          400: '#C49A2D',
          500: '#B8860B',
          600: '#9A7209',
          700: '#7C5C07',
          800: '#5E4505',
          900: '#3F2F03',
        },
      },
      fontFamily: {
        heading: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(26,26,26,0.7) 0%, rgba(139,26,26,0.4) 100%)',
        'card-gradient': 'linear-gradient(180deg, transparent 0%, rgba(26,26,26,0.8) 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;

import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Healing & Professional Palette (User Provided) */
        primary: {
          DEFAULT: '#769382', // Sage Green (healing, tái sinh)
          50: '#F1F4F2',
          100: '#E3EAE6',
          200: '#C9D3CA', // Mint Fresh as lighter supporting shade
          300: '#B2C2B6',
          400: '#9BAEA1',
          500: '#769382',
          600: '#5E7869',
          700: '#485C50',
          800: '#324039',
          900: '#222B25',
        },
        forest: {
          DEFAULT: '#2F5233', // Forest Deep
          50: '#EDF4EE',
          100: '#D6E6D8',
          200: '#A8C8AC',
          300: '#7AAA80',
          400: '#4F8555',
          500: '#2F5233',
          600: '#254229',
          700: '#1B311F',
          800: '#132417',
          900: '#0C1710',
        },
        mint: {
          DEFAULT: '#C9D3CA', // Mint Fresh
          50: '#F7F9F7',
          100: '#EFF2EF',
          200: '#E3E9E4',
          300: '#D7E0D8',
          400: '#CDD7CE',
          500: '#C9D3CA',
          600: '#AAB3AB',
          700: '#8B938C',
          800: '#6C736D',
          900: '#4C514C',
        },
        golden: {
          DEFAULT: '#E6BE8A', // Golden Sun
          50: '#FDF7EF',
          100: '#F9ECD8',
          200: '#F2D7B0',
          300: '#EBC389',
          400: '#E6BE8A',
          500: '#C79D60',
          600: '#A87E3E',
          700: '#895F25',
          800: '#5C3F17',
          900: '#2E1F0B',
        },
        rose: {
          DEFAULT: '#FCE4EC', // Pale Rose
          50: '#FEFAFB',
          100: '#FCEFF4',
          200: '#FCE4EC',
          300: '#F7CEDC',
          400: '#F0B3C8',
          500: '#E391A9',
          600: '#C4687F',
          700: '#A0425A',
          800: '#6C2A3B',
          900: '#37141E',
        },
        teal: {
            DEFAULT: '#00BCD4', // Deep Teal (clarity)
            50: '#E5FBFE',
            100: '#C0F5FA',
            200: '#8AEBF5',
            300: '#52DCEA',
            400: '#1FC7DB',
            500: '#00BCD4',
            600: '#0095AB',
            700: '#006D7E',
            800: '#004953',
            900: '#00262B',
        },
        /* Semantic aliases mapping to palette */
        success: '#4A7F58',
        warning: '#B2653A',
        info: '#4A768A',
        neutral: {
          50: '#F3EFE3', // Cream Light (secondary BG)
          100: '#ECE8DA',
          200: '#E0DBCC',
          300: '#D1CDBD',
          400: '#C0C3B9', // Warm Taupe base
          500: '#A8AAA2',
          600: '#7C7E78',
          700: '#575854',
          800: '#343431',
          900: '#161313', // Charcoal text
        },
        dark: '#161313',
        light: '#F3EFE3',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out',
        'slide-in-right': 'slideInRight 0.6s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseGlow: {
          '0%': { boxShadow: '0 0 20px rgba(45, 212, 191, 0.4)' },
          '100%': { boxShadow: '0 0 40px rgba(45, 212, 191, 0.8), 0 0 60px rgba(45, 212, 191, 0.4)' },
        },
      },
    },
  },
  plugins: [
    typography,
  ],
}
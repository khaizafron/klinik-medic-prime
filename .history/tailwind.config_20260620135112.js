/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f7fc',
          100: '#e0eff9',
          200: '#b8daf1',
          300: '#7cbbe4',
          400: '#3899d2',
          500: '#0F4C81', // Brand Classic Corporate Blue
          600: '#0c3d69',
          700: '#0b3254',
          800: '#0a2a46',
          900: '#09243b',
          950: '#051829',
        },
        secondary: {
          50: '#f0fafb',
          100: '#d9f2f4',
          200: '#b5e5e9',
          300: '#7dd2d8',
          400: '#3fb2bc',
          500: '#00A6A6', // Brand Modern Teal/Cyan
          600: '#008588',
          700: '#006d71',
          800: '#005b5f',
          900: '#004c50',
        },
        accent: {
          50: '#eefcf4',
          100: '#d4f7e2',
          200: '#aaf0c7',
          300: '#70e5a1',
          400: '#37d377',
          500: '#2ECC71', // Brand Vibrant Healthy Green
          600: '#22a95c',
          700: '#1b874a',
          800: '#166d3c',
          900: '#125932',
        },
        purple: {
          900: '#0b3254',
          800: '#0F4C81',
          700: '#1c5d94',
          600: '#2b6ea6',
          500: '#00A6A6',
          400: '#00b5b5',
          300: '#33c1c1',
          100: '#d9f2f4',
          50: '#f0fafb',
        },
        lavender: '#f1f5f9',
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '3xl': '24px',
        '4xl': '32px',
        '5xl': '40px',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(30px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

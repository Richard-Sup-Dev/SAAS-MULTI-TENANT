/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/styles/**/*.{css,scss}",
  ],
  theme: {
    extend: {
      keyframes: {
        bgmove: {
          '0%': { 'background-position': '50% 0%' },
          '25%': { 'background-position': '100% 50%' },
          '50%': { 'background-position': '50% 100%' },
          '75%': { 'background-position': '0% 50%' },
          '100%': { 'background-position': '50% 0%' },
        },
        cardPulse: {
          '0%, 100%': { filter: 'brightness(1)' },
          '50%': { filter: 'brightness(1.04)' },
        },
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        bgmove: 'bgmove 12s linear infinite',
        cardPulse: 'cardPulse 2.2s cubic-bezier(0.4,0,0.2,1) infinite',
        fadeIn: 'fadeIn 0.7s cubic-bezier(0.4,0,0.2,1) both',
      },
    },
  },
  plugins: [],
};

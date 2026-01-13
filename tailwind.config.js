/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'acpok-yellow': '#FFD700',
        'acpok-gold': '#D4AF37',
        'acpok-black': '#000000',
        'acpok-white': '#FFFFFF',
      },
      fontFamily: {
        'sans': ['Roboto', 'Open Sans', 'system-ui', 'sans-serif'],
        'heading': ['Montserrat', 'Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
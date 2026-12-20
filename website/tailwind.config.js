/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#08A9E0',
        'primary-deep': '#087FAE',
        'primary-light': '#E8F8FD',
        'water-cyan': '#42C5E8',
        'dark-text': '#172B36',
        'secondary-text': '#667985',
        'footer-bg': '#101C24',
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(8, 127, 174, 0.12)',
        card: '0 4px 24px rgba(23, 43, 54, 0.06)',
        glow: '0 10px 30px rgba(8, 169, 224, 0.25)',
      },
    },
  },
  plugins: [],
};

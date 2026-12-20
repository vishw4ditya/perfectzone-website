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
        'sidebar-bg': '#101C24',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

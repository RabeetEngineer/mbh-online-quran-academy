/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8EC',
        brown: '#5C3418',
        copper: '#A85F22',
        emerald: '#1F8A5B',
        softGreen: '#E7F6EE',
        gold: '#D9A441',
        charcoal: '#2F2A24',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 18px 55px rgba(92, 52, 24, 0.12)',
        soft: '0 12px 30px rgba(47, 42, 36, 0.08)',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        terracotta: {
          DEFAULT: '#B77458',
          50: '#FBF5F2',
          100: '#F6EAE4',
          200: '#ECCEC0',
          300: '#E1B29C',
          400: '#CA896E',
          500: '#B77458',
          600: '#A15E43',
          700: '#834A33',
          800: '#673825',
          900: '#4D291A',
        },
        charcoal: {
          DEFAULT: '#444646',
          50: '#F6F6F6',
          100: '#E6E7E7',
          200: '#CDCECD',
          300: '#A4A7A7',
          400: '#6D7171',
          500: '#535656',
          600: '#444646',
          700: '#343636',
          800: '#262727',
          900: '#1A1B1B',
          950: '#101111',
        },
        'warm-white': '#F7F3EE',
        'soft-cream': '#EEE8DF',
        'sand': '#E5DDD1',
        'champagne': '#D9BA8F',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', '"DM Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        'ultra-wide': '0.25em',
        'architectural': '0.18em',
      },
      backgroundImage: {
        'radial-fade': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}

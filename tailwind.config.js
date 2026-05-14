module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EEF8F5',
          100: '#D3E6BE',
          200: '#86C242',
          300: '#2BB673',
          400: '#208D44',
          500: '#055934',
          600: '#0A353E',
          700: '#1D2921',
          800: '#5C6660',
          900: '#1A3A2E',
        },
        secondary: {
          50: '#F2F7ED',
          100: '#A7E0C5',
          200: '#45D984',
          300: '#1E9D5A',
          400: '#0A353E',
        }
      },
      fontFamily: {
        'alexandria': ['Alexandria', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
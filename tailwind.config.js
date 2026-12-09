/** @type {import('tailwindcss').Config} */
module.exports = {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: ["./index.html"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fbf8f3',
          100: '#f6eedf',
          200: '#ecdabf',
          300: '#dfc097',
          400: '#d1a36e',
          500: '#b88349',
          600: '#9d663b',
          700: '#7e4e31',
          800: '#67402c',
          900: '#553627',
          950: '#2f1b13',
        }
      }
    }
  },
  plugins: [],
};

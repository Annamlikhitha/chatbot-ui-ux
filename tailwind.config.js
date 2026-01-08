/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FFA500', // Orange
        'primary-light': '#FFC04D',
        'primary-dark': '#E69500',
        background: '#FFF8E7', // Cream/Light Orange
      },
      fontFamily: {
        sans: ['"Varela Round"', '"Nunito"', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      }
    },
  },
  plugins: [],
}

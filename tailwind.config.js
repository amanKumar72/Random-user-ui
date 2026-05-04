/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#F0F7EB', // Light green background
        accent: '#4CAF50',  // Darker green for accents
        dark: '#333333',    // Dark text
        sage: {
          50: '#F8FAF5',
          100: '#F0F7EB',
          200: '#E1F2D8',
          300: '#C8E5B5',
          400: '#A8D48F',
          500: '#8BC34A', // Primary green
          600: '#7CB342',
          700: '#689F38',
          800: '#558B2F',
          900: '#33691E',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      }
    },
  },
  plugins: [],
}

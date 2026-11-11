/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm neutral palette — salon/trade aesthetic
        ivory: {
          DEFAULT: '#FAF7F2',
          dark: '#F2EBE0',
        },
        mocha: {
          50:  '#FDF8F5',
          100: '#F5EDE2',
          200: '#E8D6C4',
          300: '#D6BA9A',
          400: '#C29A72',
          500: '#AD7E50',
          600: '#8E6440',
          700: '#6E4B2E',
          800: '#52361F',
          900: '#382314',
        },
        ash: {
          50:  '#F9F9F8',
          100: '#EDEDEB',
          200: '#D9D9D5',
          300: '#BCBCB5',
          400: '#9C9C94',
          500: '#7E7E75',
          600: '#636360',
          700: '#4E4E4B',
          800: '#3A3A38',
          900: '#272726',
        },
        champagne: '#E8D5B0',
        bronze: '#8B6914',
        gold: '#C4A040',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body: ['var(--font-jost)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'widest2': '0.2em',
        'widest3': '0.3em',
      },
    },
  },
  plugins: [],
};

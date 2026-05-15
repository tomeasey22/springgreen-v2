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
        // Spring Green brand palette — exact values from Pantone swatches (PDF page 5)
        green: {
          DEFAULT: '#6ea570',  // Pantone 7730c
          dark:    '#4a7a4c',
          deep:    '#1E3A1E',
        },
        cream: {
          DEFAULT: '#f6f8e9',  // Pantone 621c
          dark:    '#e8ead8',
        },
        terracotta: '#ee7c55', // Pantone 1635c — brand accent
        rust:       '#a84e2e', // Deeper terracotta — stronger accent
        sage:       '#b8d4ba', // Light green — soft section backgrounds
        stone:      '#e8ddd0', // Warm neutral — between cream and terracotta
        brand: {
          black: '#0D0D0D',
          white: '#FAFAF8',
        },
      },
      fontFamily: {
        display:   ['var(--font-cabin)', 'sans-serif'],
        condensed: ['var(--font-cabin)', 'sans-serif'],
        body:      ['var(--font-cabin)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

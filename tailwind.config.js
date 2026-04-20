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
        bg: {
          DEFAULT: '#0a0a0a',
          card: '#141414',
          hover: '#1a1a1a',
          muted: '#1e1e1e',
          deep: '#252525',
        },
        point: {
          DEFAULT: '#ff2d78',
          light: '#ff6b9d',
          muted: '#cc2460',
          faint: '#7a1a3e',
        },
      },
      fontFamily: {
        sans: ['Wanted Sans Variable', 'Wanted Sans', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        'card': '0 1px 8px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 4px 16px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
};

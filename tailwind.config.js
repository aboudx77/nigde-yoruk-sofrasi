/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        yoruk: {
          red: {
            DEFAULT: '#801414',
            light: '#9E1B1B',
            dark: '#5C0F0F',
            soft: '#FAF0F0',
          },
          amber: {
            DEFAULT: '#D97706',
            light: '#F59E0B',
            dark: '#B45309',
            glow: '#FEF3C7',
          },
          cream: {
            DEFAULT: '#FAF7F2',
            card: '#FFFFFF',
            muted: '#F3EDE2',
            border: '#E7E0D3',
          },
          charcoal: {
            DEFAULT: '#1C1917',
            muted: '#57534E',
            light: '#78716C',
          }
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'warm-sm': '0 2px 8px rgba(128, 20, 20, 0.06)',
        'warm-md': '0 6px 20px rgba(128, 20, 20, 0.08)',
        'warm-lg': '0 12px 32px rgba(128, 20, 20, 0.12)',
        'glow-amber': '0 0 25px rgba(217, 119, 6, 0.25)',
      }
    },
  },
  plugins: [],
}

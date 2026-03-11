/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#000000',
          light: '#0A0A0A',
        },
        gold: {
          DEFAULT: '#D4AF37',
          bright: '#FFD700',
          muted: '#C0A020',
        },
        glitch: {
          red: '#FF003C',
          cyan: '#00FFFF',
        }
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        syne: ['Syne', 'sans-serif'],
      },
      animation: {
        'glitch': 'glitch 5s infinite',
        'shimmer': 'shimmer 2s infinite linear',
      },
      keyframes: {
        glitch: {
          '0%, 96%, 100%': { transform: 'translate(0)' },
          '97%': { transform: 'translate(-2px, 2px)' },
          '98%': { transform: 'translate(2px, -2px)' },
          '99%': { transform: 'translate(-2px, 0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}

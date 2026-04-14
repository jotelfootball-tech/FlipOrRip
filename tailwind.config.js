/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0F0F12',
        gold: '#F5A623',
        panel: '#1A1A1F',
      },
      fontFamily: {
        sans: ['Barlow', 'sans-serif'],
        bebas: ['Bebas Neue', 'sans-serif'],
      },
      animation: {
        'coin-flip': 'flip 2s cubic-bezier(0.4, 0.0, 0.2, 1) infinite',
        'pop-in': 'pop 0.3s ease-out',
        'spin-3d': 'spin3d 0.6s ease-in-out',
      },
      keyframes: {
        flip: {
          '0%': { transform: 'rotateY(0)' },
          '100%': { transform: 'rotateY(720deg)' },
        },
        pop: {
          '0%': { transform: 'scale(0.8) translateY(20px)', opacity: '0' },
          '100%': { transform: 'scale(1) translateY(0)', opacity: '1' },
        },
        spin3d: {
          '0%': { transform: 'rotateY(0deg)' },
          '50%': { transform: 'rotateY(900deg)' },
          '100%': { transform: 'rotateY(0deg)' },
        }
      }
    },
  },
  plugins: [],
}

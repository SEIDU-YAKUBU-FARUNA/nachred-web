// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#361275',
          cyan: '#18E5FF',   
          navy: '#0B2545',   
          slate: '#5B7388',  
          charcoal: '#4A4A4A' 
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      // Add this animation block
      animation: {
        marquee: 'marquee 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
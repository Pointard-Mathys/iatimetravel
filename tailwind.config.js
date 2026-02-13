/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // PALETTE DE COULEURS "CHRONOS"
      colors: {
        brand: {
          void: '#000000',     // Noir absolu
          darker: '#050505',   // Fond principal
          dark: '#0a0a0a',     // Surface des cartes
          surface: '#121212',  // Surface secondaire
          gold: '#f59e0b',     // Ambre/Or
          light: '#e2e8f0',    // Texte standard
          hologram: '#10b981', // Vert émeraude
          alert: '#ef4444',    // Rouge
        }
      },
      
      // TYPOGRAPHIE IMMERSIVE
      fontFamily: {
        serif: ['Cinzel', 'Playfair Display', 'serif'],
        sans: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['Courier New', 'monospace'],
      },

      // TEXTURES & IMAGES DE FOND
      backgroundImage: {
        'noise': "url('https://grainy-gradients.vercel.app/noise.svg')",
        'glass': 'linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)',
      },

      // ANIMATIONS PERSONNALISÉES
      keyframes: {
        'pulse-slow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'scanline': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'spin-slow': {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },

      // CLASSES D'ANIMATION
      animation: {
        'pulse-slow': 'pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scanline 8s linear infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
        'fade-in': 'fade-in-up 0.8s ease-out forwards',
      },

      cursor: {
        'none': 'none',
      }
    },
  },
  plugins: [],
}
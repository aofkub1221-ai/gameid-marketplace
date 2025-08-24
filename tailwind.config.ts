import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0b0b12',
        neon: {
          purple: '#8a2be2',
          pink: '#ff3cac',
          blue: '#4fd1ff'
        }
      },
      boxShadow: {
        neon: '0 0 10px rgba(138,43,226,0.7), 0 0 20px rgba(79,209,255,0.35)'
      },
      fontFamily: {
        futuristic: ['Orbitron', 'Rajdhani', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
} satisfies Config

import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],

  theme: {
    extend: {
      colors: {
        morvix: {
          red:   '#C41E1E',
          navy:  '#1a1a2e',
          gold:  '#F5C842',
        },
      },

      fontFamily: {
        sans:    ['DM Sans',  'sans-serif'],
        display: ['Syne',     'sans-serif'],
      },

      // ── Animations custom MORVIX ──────────────────────────
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)'    },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)'   },
          '50%':      { transform: 'translateY(-10px)'  },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(196,30,30,0.25)' },
          '50%':      { boxShadow: '0 0 40px rgba(196,30,30,0.55)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0%)'   },
          '100%': { transform: 'translateX(-50%)' },
        },
        shine: {
          'from': { transform: 'translateX(-120%) skewX(-20deg)' },
          'to':   { transform: 'translateX(220%)  skewX(-20deg)' },
        },
      },

      animation: {
        'fade-up':   'fade-up 0.5s ease forwards',
        'fade-in':   'fade-in 0.3s ease forwards',
        'float':     'float 4s ease-in-out infinite',
        'glow':      'glow-pulse 3s ease-in-out infinite',
        'marquee':   'marquee 28s linear infinite',
        'shine':     'shine 3s infinite',
      },
    },
  },

  plugins: [],
}

export default config

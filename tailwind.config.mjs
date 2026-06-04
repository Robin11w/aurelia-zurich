/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        // INK = light/foreground (cream values) — used for text & accents on dark background
        ink: {
          DEFAULT: '#F5F1EA',   // primary text & display
          deep: '#FAF8F3',      // brightest accents
          stone: '#C9C0AE',     // muted heading
          muted: '#8F8675',     // body / secondary copy
          fade: '#5C5547',      // very low contrast accents
        },
        // CREAM = dark/background (graphite values) — used for surfaces
        cream: {
          DEFAULT: '#15120E',   // page background
          light: '#1F1B16',     // raised surface (cards, footer)
          warm: '#0F0D0A',      // alternating section (slightly darker)
          deep: '#0A0907',      // deepest contrast
        },
        // GOLD — accent, slightly warmer & brighter for dark backgrounds
        gold: {
          DEFAULT: '#C6A063',
          deep: '#9A7B41',
          light: '#E4C188',
          glow: '#F0D9A4',
        },
        // Aliases for the new component
        graphite: {
          DEFAULT: '#15120E',
          deep: '#0A0907',
          warm: '#1F1B16',
          soft: '#2A241D',
          ash: '#3A3329',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        widest2: '0.32em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
        slow: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        'scroll-dot': {
          '0%, 100%': { transform: 'translateY(-100%)' },
          '50%': { transform: 'translateY(300%)' },
        },
      },
      animation: {
        'scroll-dot': 'scroll-dot 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

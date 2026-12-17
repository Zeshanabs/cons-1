/** @type {import('tailwindcss').Config} */
// ─────────────────────────────────────────────────────────────
// BRAND COLOURS & FONTS live here. Change a hex value below and
// every component using it (bg-navy, text-bronze …) updates.
// ─────────────────────────────────────────────────────────────
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Button variants are composed dynamically (btn-${variant}), so keep them.
  safelist: ['btn-solid', 'btn-outline', 'btn-outline-dark', 'btn-navy'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#082B36', // dominant background
          light: '#0E3A47', // cards / raised panels
          deep: '#051E26', // footer / deepest shade
        },
        bronze: {
          DEFAULT: '#AA784E', // primary accent
          light: '#C99A6B', // text accents
        },
        ivory: {
          DEFAULT: '#F6F1E7', // text + light panels
          dim: '#E9E1D1',
        },
        whatsapp: '#25D366',
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Montserrat', 'system-ui', 'Arial', 'sans-serif'],
        serif: ['"Libre Baskerville"', 'Georgia', 'serif'],
        urdu: ['"Noto Nastaliq Urdu"', 'serif'],
      },
      letterSpacing: {
        label: '0.3em',
        wide2: '0.18em',
      },
      borderRadius: {
        // Square corners are part of the brand. Keep at 0.
        none: '0',
      },
      maxWidth: {
        site: '1320px',
      },
      boxShadow: {
        glow: '0 24px 60px -20px rgba(170,120,78,0.55), 0 0 0 1px rgba(201,154,107,0.35)',
      },
      transitionTimingFunction: {
        lux: 'cubic-bezier(0.77, 0, 0.175, 1)',
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        kenburns: {
          '0%': { transform: 'scale(1) translate3d(0,0,0)' },
          '100%': { transform: 'scale(1.16) translate3d(-1.5%, -1%, 0)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(1.7)', opacity: '0' },
        },
        scrollCue: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '50%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '51%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
      },
      animation: {
        kenburns: 'kenburns 14s ease-out forwards',
        pulseRing: 'pulseRing 2.2s ease-out infinite',
        scrollCue: 'scrollCue 2.4s cubic-bezier(0.77,0,0.175,1) infinite',
      },
    },
  },
  plugins: [],
}

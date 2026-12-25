/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        oxford: '#10243e',
        oxfordDeep: '#0b1a2f',
        brass: '#b08d3b',
        brassSoft: '#d4b86a',
        ivory: '#fdfbf7',
        parchment: '#f6f0e3',
        alabaster: '#f8f5ef',
        ink: '#1a2433',
        muted: '#6f7b8a',
      },
      fontFamily: {
        amiri: ['Amiri', 'serif'],
        cairo: ['Cairo', 'sans-serif'],
        tajawal: ['Tajawal', 'sans-serif'],
        ibm: ['IBM Plex Sans Arabic', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(16,36,62,0.10), 0 1px 0 rgba(255,255,255,0.5) inset',
        glassLg: '0 20px 60px rgba(16,36,62,0.16), 0 1px 0 rgba(255,255,255,0.55) inset',
        sheet: '0 18px 50px rgba(16,36,62,0.18)',
      },
      borderRadius: {
        glass: '22px',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

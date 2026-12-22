/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#4ADE80',
        'primary-dark': '#22C55E',
        lime: '#C6FF4D',
        background: '#0A0D0B',
        surface: '#0F1411',
        raised: '#141B16',
        ink: '#F5F7F5',
        muted: '#8A968E',
        divider: '#1E2A22',
        deep: '#060807',
        gold: '#FACC15',
      },
      fontFamily: {
        display: ['"Chakra Petch"', '"Geist"', 'sans-serif'],
        body: ['"Geist"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        twinkle: { '0%, 100%': { opacity: '0.15' }, '50%': { opacity: '1' } },
        'scan-y': { '0%, 100%': { top: '-10%' }, '50%': { top: '88%' } },
        blink: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0' } },
      },
      animation: {
        twinkle: 'twinkle 3s ease-in-out infinite',
        'scan-y': 'scan-y 4s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
}

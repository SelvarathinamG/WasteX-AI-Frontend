/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Public Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace']
      },
      colors: {
        navy: {
          950: '#092f2a',
          900: '#103e36',
          800: '#174f44',
          700: '#32665c',
          600: '#233457'
        },
        wastex: {
          green: '#087654',
          greendark: '#06553f',
          amber: '#D98E28',
          orange: '#D9682B',
          red: '#D63A3A'
        }
      },
      boxShadow: {
        panel: '0 1px 0 rgba(255,255,255,0.04) inset, 0 8px 24px rgba(3,8,16,0.35)'
      }
    }
  },
  plugins: []
}

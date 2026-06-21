/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          deep:  'var(--bg-deep)',
          mid:   'var(--bg-mid)',
          light: 'var(--bg-light)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          dim:     'var(--accent-dim)',
        },
        text: {
          main:  'var(--text-main)',
          muted: 'var(--text-muted)',
          dim:   'var(--text-dim)',
        },
        // aliases para no romper clases tailwind existentes mientras migramos
        navy: {
          DEFAULT: 'var(--bg-deep)',
          light:   'var(--bg-mid)',
          lighter: 'var(--bg-light)',
        },
        teal: {
          accent: 'var(--accent)',
        },
        slate: {
          primary:   'var(--text-main)',
          secondary: 'var(--text-muted)',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'sans-serif'],
        mono:    ['Fira Code', 'monospace'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in':  'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

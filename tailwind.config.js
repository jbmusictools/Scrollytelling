/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        editor: {
          bg: '#0f1117',
          panel: '#1a1d27',
          border: '#2a2d3a',
          accent: '#6366f1',
          hover: '#252838',
          text: '#e2e8f0',
          muted: '#64748b',
        },
      },
    },
  },
  plugins: [],
}

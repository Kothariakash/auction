/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cricket-green': '#2a9d8f',
        'cricket-gold': '#f4a261',
        'cricket-blue': '#264653',
        'cricket-red': '#e76f51',
        'stadium-dark': '#0a0e27',
        'stadium-light': '#1a1f3a',
        'accent-yellow': '#ffd60a',
        'accent-green': '#00f5ff',
      },
      fontFamily: {
        'stadium': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(255, 214, 10, 0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(255, 214, 10, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'selector',
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        secondary: '#64748b',
        dark: '#030712', // Darker background
        light: '#f8fafc',
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4',
          glow: '#00f3ff', // Jarvis Cyan
        },
      },
      fontFamily: {
        mono: ['"Share Tech Mono"', 'monospace'], // Sci-fi font
      },
    },
  },
  plugins: [],
}

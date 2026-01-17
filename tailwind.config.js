/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pink-bug': '#ffb6c1',
        'neo-pink': '#ec4899',
        'neo-indigo': '#6366f1',
        'neo-yellow': '#facc15',
        'neo-red': '#ef4444',
        'neo-green': '#22c55e',
        'stone-900': '#1c1917',
        'stone-800': '#292524',
      },
      boxShadow: {
        'hard': '4px 4px 0 rgba(0, 0, 0, 1)',
        'hard-lg': '8px 8px 0 rgba(0, 0, 0, 1)',
      },
      fontFamily: {
        'neo': ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

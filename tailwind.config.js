/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#534AB7',
        'student-green': '#0F6E56',
        'club-coral': '#993C1D',
      },
    },
  },
  plugins: [],
}


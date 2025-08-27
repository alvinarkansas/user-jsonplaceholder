/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'ntrl-100': "#23272F",
        'ntrl-200': "#1A1D23",
        'ntrl-300': "#121418",
        primary: "#03C39A"
      }
    },
  },
  plugins: [],
}


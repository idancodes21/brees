/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: "#4F1FB0",
        glow: "#6B5CFF",
        wordmark: "#FFD3C6",
        onboard: "#4B3FE8",
        primary: "#2E24D8",
        ink: "#12104A",
        muted: "#4A4880",

        screen: "#F4F7FF",
        pill: "#E4E2FB",
        label: "#8A8AA3",
      },
    },
  },
  plugins: [],
};

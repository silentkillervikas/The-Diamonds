module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "Segoe UI", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#1d9bf0",
        },
        accent: {
          DEFAULT: "#e879f9",
        },
        surface: {
          light: "#f3f8ff",
          dark: "#050816",
        },
      },
    },
  },
  plugins: [],
};

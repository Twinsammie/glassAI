/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "dark-0": "#0D0F18",
        "dark-1": "#161825",
        "dark-2": "#1F2233",
        // Add gradients as needed
      },
    },
  },
  plugins: [
    // e.g., require('@tailwindcss/forms'), require('@tailwindcss/typography')
  ],
};

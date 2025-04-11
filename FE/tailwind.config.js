/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
      extend: {
        colors: {
          custom: '#6366f1',
        },
        borderRadius: {
          button: '0.375rem',
        },
      },
    },
    plugins: [],
  }
  
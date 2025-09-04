const plugin = require('tailwindcss/plugin')
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{html,js,tsx,ts}',
    './components/**/*.{html,js,tsx}',],
  theme: {
    extend: {
      screens: {
        "2xs": "var(--small-mobile-screen)",
        "xs": "var(--medium-mobile-screen)",
        "sm": "var(--large-mobile-screen)",
        "md": "var(--ipad-screen)",
        "lg": "var(--desktop-screen)",
        "xl": "var(--large-desktop-screen)",
        "xxl": "var(--extra-large-desktop-screen)",
      },
      colors: {
        "primary": "var(--primary-color)",
        "table-border": "var(--table-border-color)"
      },
      fontSize: {
        "3xs": ".4rem",
        "2xs": ".6rem",
        "9xl": "15rem",
        "3xl": "3rem",
        "4xl": "4rem",
        "5xl": "5rem",
        "6xl": "6rem",
      },
      borderRadius: {
        "4xl": "30px",
        "custom": "var(--border-radius)"
      },
      fontFamily: {
        open: ['Open Sans', "sans-serif"],
      },
      boxShadow: {
        'custom': '0px 0px 3px var(--primary-color)',
      }
    },
  },
  plugins: [
    plugin(function ({ addBase, addComponents, addUtilities, theme }) {
      addBase({
        'h1': {
          fontSize: theme('fontSize.3xl'),
          fontFamily: theme('fontFamily.open'),
        },
        'h2': {
          fontSize: theme('fontSize.xl'),
        },
      })

    })
  ]
}

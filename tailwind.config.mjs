/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        ivory: "#fbf7ef",
        pearl: "#fffdf8",
        linen: "#eee2d0",
        almond: "#dcc7ac",
        cacao: "#3b2921",
        umber: "#6f5142",
        gold: "#b98b4b",
        blush: "#efe2dc"
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 60px rgba(59, 41, 33, 0.09)"
      }
    }
  },
  plugins: []
};

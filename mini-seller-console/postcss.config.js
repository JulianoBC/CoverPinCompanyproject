// postcss.config.js
export default {
  plugins: {
    '@tailwindcss/postcss': {}, // ✅ Plugin correto para Tailwind v4+
    autoprefixer: {},
  },
}
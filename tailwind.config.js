/* rebuild tw.css after adding classes:
   npx tailwindcss@3.4.17 -i tw.in.css -o tw.css --minify */
module.exports = Object.assign({
  theme: {
    extend: {
      colors: {
        obsidian: { 950: '#0b0e0d', 900: '#121715', 800: '#1a221f', 700: '#26312d' },
        alabaster: { 50: '#ffffff', 100: '#faf9f6', 200: '#f3f1ec', 300: '#e6e2d8' },
        sage: { 50: '#f1f6f4', 100: '#dce8e3', 200: '#b8d1c7', 600: '#275c4d', 700: '#1d473b', 800: '#143026' },
        champagne: { 300: '#e5cfa8', 400: '#cfa96e', 500: '#b48a4e', 600: '#936d38' }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif']
      }
    }
  }
}, {content:["./index.html","./*.js","./i18n/*.js"]})

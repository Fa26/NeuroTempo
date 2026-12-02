export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: { fontFamily: {
     sans: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
    display: ['"Cormorant Garamond"', 'serif'] }, colors: { ink: '#0e0d0d', panel: '#1111' } } },
  plugins: []
}

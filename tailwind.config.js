/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ronin: {
          bg: '#050505',
          red: '#E10600',
          white: '#F5F5F5',
          gray: '#A7A7A7',
          charcoal: '#121212',
          card: '#0D0D0D',
        }
      },
      fontFamily: {
        bebas: ['"Bebas Neue"', 'Anton', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'red-glow': '0 0 25px rgba(225, 6, 0, 0.45)',
        'red-glow-lg': '0 0 50px rgba(225, 6, 0, 0.6)',
        'red-glow-sm': '0 0 12px rgba(225, 6, 0, 0.35)',
      },
      letterSpacing: {
        widest: '0.25em',
        ultra: '0.35em',
      },
      backgroundImage: {
        'radial-gradient-hero': 'radial-gradient(circle at 60% 50%, rgba(225, 6, 0, 0.15), transparent 70%)',
        'noise': 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.03\'/%3E%3C/svg%3E")',
      }
    },
  },
  plugins: [],
}

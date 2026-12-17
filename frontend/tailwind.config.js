/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Poppins', 'system-ui', 'sans-serif'],
        editorial: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        'sky-blue': '#0ea5e9',
        midnight: '#03142B',
        'deep-navy': '#061D3C',
        'navy-card': '#0A244A',
        'electric-cyan': '#19C9E8',
        'vibrant-orange': '#FF8A1F',
        'warm-white': '#F7F9FC',
        'muted-blue': '#8CA5C8',
        dark: {
          900: '#030712',
          800: '#060f1e',
          700: '#0a1628',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};

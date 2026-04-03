import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        duck: {
          bg: '#07110A',
          panel: '#0D1910',
          line: '#1E3726',
          green: '#76F738',
          greenSoft: '#B8FF72',
          orange: '#FF9D1E',
          orangeSoft: '#FFC867',
          ink: '#F5F7F5',
          mute: '#9BB29E',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(118,247,56,0.15), 0 0 40px rgba(118,247,56,0.08)',
        orange: '0 0 0 1px rgba(255,157,30,0.18), 0 0 35px rgba(255,157,30,0.08)',
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(118,247,56,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(118,247,56,0.08) 1px, transparent 1px)',
        scan: 'linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0))',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;

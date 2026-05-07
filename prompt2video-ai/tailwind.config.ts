import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { bg: '#05050a', card: '#10121a', accent: '#6d5efc' },
      backgroundImage: {
        grid: 'radial-gradient(circle at top, rgba(109,94,252,.25), transparent 60%)'
      }
    }
  },
  plugins: []
} satisfies Config;

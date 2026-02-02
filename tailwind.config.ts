import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#FFFFFF',
        'secondary': '#F5F5F0',
        'accent': '#D4C4B0',
        'text-primary': '#4A4A4A',
        'text-secondary': '#8B8B8B',
        'dark-overlay': 'rgba(0, 0, 0, 0.4)',
        'footer-bg': '#6B655D',
        'dining-bg': '#5C554D',
        // Keeping existing luxury colors for backward compatibility if needed, but updated to match new palette where possible
        'luxury-cream': '#F5F5F0', 
        'luxury-black': '#4A4A4A',
        'luxury-gold': '#D4C4B0',
      },
      fontFamily: {
        sans: ['var(--font-montserrat)', 'var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-cormorant)', 'var(--font-playfair)', 'Georgia', 'serif'],
        script: ['var(--font-great-vibes)', 'cursive'],
        display: ['var(--font-cormorant)', 'serif'],
        elegant: ['var(--font-cormorant)', 'serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      letterSpacing: {
        'widest-plus': '0.2em',
      },
      maxWidth: {
        'container': '1280px',
      },
    },
  },
  plugins: [],
};

export default config;

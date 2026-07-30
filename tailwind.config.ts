// --- tailwind.config.ts ---
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'], 
        mono: ['var(--font-source-code-pro)', 'monospace'],
        inter: ['var(--font-inter)', 'sans-serif'],
      },
        colors: {
        background: '#000000', // Pure Black
        // OR a very dark gray if pure black is too stark:
        // background: '#080808', 
        foreground: '#E0E0E0', // Slightly adjusted foreground for black BG
        accent: {
          // --- START OF FIX: Reverted to the cyan color from the skills card hover border ---
          DEFAULT: '#22D3EE', // Tailwind's cyan-400
          hover: '#67E8F9',   // A lighter shade for hover (cyan-300)
          dark: '#0E7490',    // A darker shade (cyan-700)
          // --- END OF FIX ---
        },
        primary: { // Adjust these dark shades to work with a black background
            DEFAULT: '#0D0D0D', // Was slate-900, now very dark gray
            light: '#1A1A1A',   // Was slate-800, now slightly lighter dark gray
        },
        secondary: '#111111', // Was expertise box bg, make it very dark gray
        highlight: {
          pink: '#EC4899',
          blue: '#3B82F6',
          orange: '#F97316',
        },
        muted: {
          DEFAULT: '#6B7280', 
          foreground: '#888888',
        }
      },
      animation: {
        blink: 'blink 1s infinite',
        floatPhone: 'floatPhone 6s ease-in-out infinite',
        bounceArrow: 'bounceArrow 2s infinite',
        fadeInUp: 'fadeInUp 0.8s ease-out forwards',
      },
      keyframes: {
        blink: { 
          '0%, 100%': { opacity: '1' }, 
          '50%': { opacity: '0' } 
        },
        floatPhone: {
          '0%': { transform: 'translateY(0px) rotate(-2deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
          '100%': { transform: 'translateY(0px) rotate(-2deg)' },
        },
        bounceArrow: {
          '0%, 20%, 50%, 80%, 100%': {transform: 'translateY(0)'},
          '40%': {transform: 'translateY(-6px)'},
          '60%': {transform: 'translateY(-3px)'},
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
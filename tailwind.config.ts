import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    // Dynamic color classes for capabilities
    'bg-blue-500/10', 'text-blue-400',
    'bg-purple-500/10', 'text-purple-400',
    'bg-emerald-500/10', 'text-emerald-400',
    'bg-amber-500/10', 'text-amber-400',
    'bg-rose-500/10', 'text-rose-400',
    'bg-cyan-500/10', 'text-cyan-400',
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#111111',
        stone: {
          DEFAULT: '#e4e4e7',
          muted: '#a1a1aa',
          dim: '#52525b',
        },
        surface: {
          DEFAULT: '#18181b',
          elevated: '#1f1f23',
          border: '#27272a',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'Times New Roman', 'serif'],
      },
      letterSpacing: {
        tighter: '-0.03em',
      },
    },
  },
  plugins: [],
};

export default config;

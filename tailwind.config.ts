import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    screens: {
      xs: '360px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
    },
    extend: {
      colors: {
        steel: {
          50: 'rgb(var(--steel-50) / <alpha-value>)',
          100: 'rgb(var(--steel-100) / <alpha-value>)',
          200: 'rgb(var(--steel-200) / <alpha-value>)',
          300: 'rgb(var(--steel-300) / <alpha-value>)',
          400: 'rgb(var(--steel-400) / <alpha-value>)',
          500: 'rgb(var(--steel-500) / <alpha-value>)',
          600: 'rgb(var(--steel-600) / <alpha-value>)',
          700: 'rgb(var(--steel-700) / <alpha-value>)',
          800: 'rgb(var(--steel-800) / <alpha-value>)',
          900: 'rgb(var(--steel-900) / <alpha-value>)',
          950: 'rgb(var(--steel-950) / <alpha-value>)',
        },
        paper: 'rgb(var(--paper) / <alpha-value>)',
        brass: {
          300: 'rgb(var(--brass-300) / <alpha-value>)',
          500: 'rgb(var(--brass-500) / <alpha-value>)',
          600: 'rgb(var(--brass-600) / <alpha-value>)',
        },
        signal: {
          600: 'rgb(var(--signal-600) / <alpha-value>)',
          700: 'rgb(var(--signal-700) / <alpha-value>)',
        },
        whatsapp: 'rgb(var(--whatsapp) / <alpha-value>)',
      },
      fontFamily: {
        // Set in app/globals.css and switchable from the admin Designer page.
        sans: ['var(--font-body)'],
        display: ['var(--font-heading)'],
        urdu: ['var(--font-urdu)', 'var(--font-arabic)', 'serif'],
      },
      borderRadius: {
        // All corners follow --radius (Designer → Corners). With the default 6px: sm 4, md 6, lg 8, xl 12.
        DEFAULT: 'var(--radius)',
        sm: 'calc(var(--radius) * 2 / 3)',
        md: 'var(--radius)',
        lg: 'calc(var(--radius) * 4 / 3)',
        xl: 'calc(var(--radius) * 2)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        subtle: '0 1px 2px rgba(0, 0, 0, 0.05)',
        elevated: '0 4px 20px -2px rgb(var(--steel-950) / 0.18)',
      },
      maxWidth: {
        container: 'var(--container)',
      },
      animation: {
        'fade-up': 'fadeUp 0.3s ease-out forwards',
        'dial-spin': 'spin 60s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;

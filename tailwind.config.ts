import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-green': '#1A8C27',
        'action-primary': '#177E23',
        'action-primary-hover': '#146D1E',
        'action-primary-pressed': '#105C19',
        'brand-blue': '#0E2FD2',
        'brand-blue-hover': '#0B25A8',
        'text-primary': '#111C2D',
        'text-secondary': '#43516A',
        'text-on-dark': '#FFFFFF',
        'surface-page': '#FFFFFF',
        'surface-card': '#FFFFFF',
        'surface-tint': '#F6FFEA',
        'surface-subtle': '#F8FAFC',
        'border-subtle': '#DDE3E8',
        'border-brand': '#C4EA97',
        'border-control': '#878787',
        'hero-green-start': '#5B940F',
        'hero-green-end': '#84CA27',
        'hero-text-backing': '#426E0A',
        'decorative-lime': '#D2EE00',
        'status-success-text': '#166534',
        'status-success-bg': '#F0FDF4',
        'status-warning-text': '#854D0E',
        'status-warning-bg': '#FEFCE8',
        'status-error-text': '#B91C1C',
        'status-error-bg': '#FEF2F2',
        'status-info-text': '#111C2D',
        'status-info-bg': '#F6FFEA',
      },
      fontFamily: {
        heading: ['Figtree', 'system-ui', 'sans-serif'],
        sans: ['Instrument Sans', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1240px',
      },
      boxShadow: {
        artwork: '0 4px 12px rgba(17, 28, 45, 0.12)',
        dialog: '0 16px 48px rgba(17, 28, 45, 0.20)',
      },
    },
  },
  plugins: [],
} satisfies Config;

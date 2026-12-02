import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0B0B0C',
        'on-primary': '#FFFFFF',
        accent: '#C6F432',
        'on-accent': '#0B0B0C',
        'accent-subtle': '#F2FCD4',
        'on-accent-subtle': '#1A2E05',
        secondary: '#475569',
        'on-secondary': '#FFFFFF',
        surface: '#FFFFFF',
        'on-surface': '#0B0B0C',
        'surface-container-low': '#F8FAFC',
        'surface-container': '#F1F5F9',
        'surface-container-high': '#E2E8F0',
        'on-surface-variant': '#475569',
        outline: '#CBD5E1',
        'outline-variant': '#E2E8F0',
        'inverse-surface': '#0B0B0C',
        'inverse-on-surface': '#FFFFFF',
        success: '#15803D',
        'on-success': '#FFFFFF',
        'success-container': '#DCFCE7',
        'on-success-container': '#14532D',
        warning: '#B45309',
        'on-warning': '#FFFFFF',
        'warning-container': '#FEF3C7',
        'on-warning-container': '#78350F',
        error: '#B91C1C',
        'on-error': '#FFFFFF',
        'error-container': '#FEE2E2',
        'on-error-container': '#7F1D1D',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;

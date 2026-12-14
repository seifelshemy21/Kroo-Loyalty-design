/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Official KROO Brand Kit Primitives
        'kroo-terracotta': 'rgb(var(--kroo-terracotta-rgb) / <alpha-value>)',
        'kroo-burnt-umber': 'rgb(var(--kroo-burnt-umber-rgb) / <alpha-value>)',
        'kroo-off-white': 'rgb(var(--kroo-off-white-rgb) / <alpha-value>)',
        'kroo-charcoal': 'rgb(var(--kroo-charcoal-rgb) / <alpha-value>)',
        'kroo-moss': 'rgb(var(--kroo-moss-rgb) / <alpha-value>)',
        'kroo-apricot': 'rgb(var(--kroo-apricot-rgb) / <alpha-value>)',
        'kroo-mineral': 'rgb(var(--kroo-mineral-rgb) / <alpha-value>)',
        'kroo-clay': 'rgb(var(--kroo-clay-rgb) / <alpha-value>)',
        'kroo-saffron': 'rgb(var(--kroo-saffron-rgb) / <alpha-value>)',
        'kroo-stone': 'rgb(var(--kroo-stone-rgb) / <alpha-value>)',

        // Semantic Surfaces
        canvas: 'rgb(var(--bg-canvas-rgb) / <alpha-value>)',
        stage: 'rgb(var(--bg-stage-rgb) / <alpha-value>)',
        surface: 'rgb(var(--bg-surface-rgb) / <alpha-value>)',
        'surface-subtle': 'rgb(var(--bg-surface-subtle-rgb) / <alpha-value>)',
        'surface-muted': 'rgb(var(--bg-surface-muted-rgb) / <alpha-value>)',
        'surface-muted-hover': 'rgb(var(--bg-surface-muted-hover-rgb) / <alpha-value>)',
        'surface-tint': 'rgb(var(--bg-surface-tint-rgb) / <alpha-value>)',
        'surface-dark': 'rgb(var(--bg-surface-dark-rgb) / <alpha-value>)',
        'surface-dark-elevated': 'rgb(var(--bg-surface-dark-elevated-rgb) / <alpha-value>)',
        backdrop: 'var(--bg-backdrop)',

        // Semantic Text
        ink: 'rgb(var(--text-primary-rgb) / <alpha-value>)',
        'ink-secondary': 'rgb(var(--text-secondary-rgb) / <alpha-value>)',
        'ink-muted': 'rgb(var(--text-muted-rgb) / <alpha-value>)',
        disabled: 'rgb(var(--text-disabled-rgb) / <alpha-value>)',
        accent: 'rgb(var(--text-accent-rgb) / <alpha-value>)',
        'on-dark': 'rgb(var(--text-on-dark-rgb) / <alpha-value>)',
        'on-dark-muted': 'rgb(var(--text-on-dark-muted-rgb) / <alpha-value>)',
        'on-accent': 'rgb(var(--text-on-accent-rgb) / <alpha-value>)',

        // Brand Accents & Focus
        'accent-primary': 'rgb(var(--accent-primary-rgb) / <alpha-value>)',
        'accent-strong': 'rgb(var(--accent-strong-rgb) / <alpha-value>)',
        'accent-strong-hover': 'rgb(var(--accent-strong-hover-rgb) / <alpha-value>)',
        'brand-terracotta': 'rgb(var(--accent-primary-rgb) / <alpha-value>)',
        'brand-umber': 'rgb(var(--accent-strong-rgb) / <alpha-value>)',
        focus: 'rgb(var(--focus-ring-rgb) / <alpha-value>)',

        // Borders & Dividers
        'token-subtle': 'var(--border-subtle)',
        'token-default': 'var(--border-default)',
        'token-strong': 'var(--border-strong)',
        'token-accent': 'var(--border-accent)',
        'on-dark-subtle': 'var(--border-on-dark)',
        divider: 'var(--divider-default)',

        // Restrained Semantic Statuses
        'status-success-bg': 'var(--status-success-bg)',
        'status-success-text': 'var(--status-success-text)',
        'status-success-border': 'var(--status-success-border)',
        'status-success-solid': 'var(--status-success-solid)',

        'status-warning-bg': 'var(--status-warning-bg)',
        'status-warning-text': 'var(--status-warning-text)',
        'status-warning-border': 'var(--status-warning-border)',

        'status-error-bg': 'var(--status-error-bg)',
        'status-error-text': 'var(--status-error-text)',
        'status-error-border': 'var(--status-error-border)',
        'status-error-solid': 'var(--status-error-solid)',

        'status-info-bg': 'var(--status-info-bg)',
        'status-info-text': 'var(--status-info-text)',
        'status-info-border': 'var(--status-info-border)',

        // Tier Dot Tokens
        'tier-visitor': 'var(--tier-visitor)',
        'tier-resident': 'var(--tier-resident)',
        'tier-collaborator': 'var(--tier-collaborator)',
        'tier-visionary': 'var(--tier-visionary)',
      },
      fontFamily: {
        sans: ['"Red Hat Display"', 'system-ui', '-apple-system', 'sans-serif'],
        arabic: ['"Rubik"', 'system-ui', 'sans-serif'],
        editorial: ['"Young Serif"', 'Georgia', 'serif'],
      },
      borderRadius: {
        'token-sm': 'var(--radius-sm)',
        'token-md': 'var(--radius-md)',
        'token-lg': 'var(--radius-lg)',
        'token-xl': 'var(--radius-xl)',
      },
      boxShadow: {
        'token-xs': 'var(--shadow-xs)',
        'token-sm': 'var(--shadow-sm)',
        'token-md': 'var(--shadow-md)',
        'token-lg': 'var(--shadow-lg)',
      },
    },
  },
  plugins: [],
};

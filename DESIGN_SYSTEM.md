# KROO Loyalty Design System

Direction: **Editorial Minimal** — calm, geometric, and deliberate, built around KROO's core overlap concept ("shapes that share space without merging").

All tokens are centralized in [src/styles/tokens.css](./src/styles/tokens.css), bundled fonts in [src/styles/fonts.css](./src/styles/fonts.css), and applied via Tailwind CSS v3 utility classes initialized in [src/index.css](./src/index.css).

## 1. Color Tokens

### Primary Palette

| Token | Hex | Usage |
| --- | --- | --- |
| `--kroo-terracotta` | `#e4562e` | Primary buttons, hero cards, large KPI numbers |
| `--kroo-burnt-umber` | `#a52517` | Links, small colored text, overlap accents |
| `--kroo-off-white` | `#f4f1ed` | Primary structural canvas background |
| `--kroo-charcoal` | `#141214` | Primary body/heading text, dark Studio Bar, dark cards |

### Secondary Palette (Small Accents Only)

| Token | Hex | Assigned Usage |
| --- | --- | --- |
| `--kroo-moss` | `#7ea172` | Collaborator tier accent, earned points badges, positive status |
| `--kroo-apricot` | `#f2a36b` | Resident tier accent, warm geometric corner accents |
| `--kroo-mineral` | `#26547c` | Visionary tier accent, hour package badges |
| `--kroo-clay` | `#ed9494` | Subtle secondary geometric accent |
| `--kroo-saffron` | `#f6b33c` | Attention/warning accents |
| `--kroo-stone` | `#b9b3ad` | Visitor tier dot, borders/dividers, disabled state cues (never text) |

**Contrast Rule**: Terracotta (`#e4562e`) is never used for small text on Off-white (`#f4f1ed`). Small copy always uses Charcoal (`#141214`), secondary neutral (`#534d4a`), or Burnt Umber (`#a52517`).

## 2. Typography

| Role | Family | Token | Notes |
| --- | --- | --- | --- |
| Primary UI & Numbers | Red Hat Display (Variable 300–900) | `--kroo-font` | Used across titles, body, buttons, and KPI numerals |
| Arabic Localization | Rubik (400–700) | `--kroo-font-arabic` | Bundled locally for upcoming RTL Arabic support |
| Rare Editorial Accent | Young Serif (400) | `--kroo-font-editorial` | Reserved for rare editorial quotes in the Design System |

Numeric displays (points, EGP balances, dates, member IDs, OTP digits) apply `.tabular-nums` (`font-variant-numeric: tabular-nums`).

## 3. Spacing, Borders, Radii & Elevation

- **Spacing Scale** (`4px` base unit): `--space-1` (`4px`), `--space-2` (`8px`), `--space-3` (`12px`), `--space-4` (`16px`), `--space-5` (`20px`), `--space-6` (`24px`), `--space-8` (`32px`), `--space-10` (`40px`), `--space-12` (`48px`), `--space-16` (`64px`).
- **Radii**: `--radius-xs` (`6px`), `--radius-sm` (`10px`), `--radius-md` (`14px`), `--radius-lg` (`20px`), `--radius-xl` (`26px`), `--radius-pill` (`9999px`).
- **Borders**: `1px solid var(--border-subtle)` (`rgba(20, 18, 20, 0.08)`), `--border-default` (`0.13`), `--border-strong` (`0.22`).
- **Shadows**: Soft editorial elevation (`--shadow-xs`, `--shadow-sm`, `--shadow-md`, `--shadow-lg`).

## 4. Breakpoints & Container-Responsive Layout

Implemented with Tailwind CSS responsive breakpoints (`sm`, `md`, `lg`) and `useViewportClasses` in [src/utils/responsive.ts](./src/utils/responsive.ts) so both native viewport resizing and Design Lab viewport presets render authentically:

- **Desktop (`1440px`)**: `248px` left sidebar + `1120px` max-width workspace + 2-column dashboard split (`1fr` + `316px`).
- **Laptop (`1280px`)**: `248px` left sidebar + compact spacing + `286px` right card column.
- **Tablet (`768px`)**: Left sidebar collapses into slide-over drawer; top bar menu trigger appears; grids stack to 1–2 columns.
- **Mobile (`390px`)**: Sticky mobile header + single-column touch layout + sticky 5-item bottom navigation (`Home`, `Card`, `Rewards`, `Activity`, `Profile`).

## 5. Motion & Tone of Voice

- **Motion**: Short, functional transitions only (`--duration-fast: 120ms`, `--duration-base: 180ms`, `cubic-bezier(0.2, 0, 0, 1)`). No bouncy springs or celebratory confetti.
- **Tone of Voice**: Calm, specific, no exclamation marks, no emojis, no buzzwords (`premium`, `luxury`, `next-level`, `hustle`, `grind`, `vibe`, `community hub`).
- **Brand Assets**: Wordmarks and symbols are rendered directly from SVG files in `public/brand/` without recoloring, stretching, or drop shadows. Geometric marks rotate strictly in `90°` increments.

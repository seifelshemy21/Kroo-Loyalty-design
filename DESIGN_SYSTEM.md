# KROO Loyalty Design System — Editorial Minimal

All tokens live in [`src/styles/tokens.css`](./src/styles/tokens.css) and semantic utility classes live in [`src/index.css`](./src/index.css).

## 1. Official Brand Color Palette

- **Terracotta:** `#e4562e` (`--kroo-terracotta`) — Hero card surface, progress indicators, focus outlines, large display numbers
- **Burnt Umber:** `#a52517` (`--kroo-burnt-umber`) — Primary AA buttons (`#ffffff` text, 6.34:1 contrast), links, active nav items, small accent labels
- **Off-white:** `#f4f1ed` (`--kroo-off-white`) — Structural canvas background
- **Charcoal:** `#141214` (`--kroo-charcoal`) — Primary ink, dark surfaces, secondary hero badges

Secondary accent palette:
- **Moss:** `#7ea172` (Collaborator tier, earned indicators)
- **Apricot:** `#f2a36b` (Resident tier, geometric overlap marks)
- **Mineral:** `#26547c` (Visionary tier, hour packages, front-desk notices)
- **Clay:** `#ed9494`
- **Saffron:** `#f6b33c` (Pending/open invoice indicators)
- **Stone:** `#b9b3ad` (Dividers & Visitor marker only — never text)

Muted text token (`--text-muted`) is `#635c58` for WCAG 2.2 AA contrast on both `#f4f1ed` and `#ffffff`.

## 2. Typography

Configured locally in [`src/styles/fonts.css`](./src/styles/fonts.css):
- **English UI & Numerals:** `Red Hat Display` (variable weight 300–900, `.tabular-nums` for points, currency, dates, and IDs)
- **Arabic Localization Ready:** `Rubik` (400–700)
- **Rare Editorial Accent:** `Young Serif` (400)
- `LOT` is excluded (licensed font unavailable).

## 3. Accessibility & Motion

- **WCAG 2.2 AA Contrast:** Small `<18px` white text is never placed directly on Terracotta `#e4562e`; hero secondary elements use Charcoal `#141214` or crisp white pill badges.
- **Skip Link & Landmarks:** `<a href="#main-content" class="skip-link">` targets focusable `<main id="main-content">`. Every screen renders a visible `<h1>` at mobile and desktop widths.
- **Keyboard & Dialogs:** `Modal` traps focus (`Tab`/`Shift+Tab`), supports `Escape` to close, and restores focus to its opener. `SegmentedControl` implements `tablist`/`tab` roving `tabIndex` with `ArrowLeft`/`ArrowRight`/`Home`/`End`.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables non-essential transitions and animations and enforces `scroll-behavior: auto`.
- **Touch Targets:** Buttons, inputs, switches, modal close controls, and nav links maintain `>= 40–44px` interactive height.

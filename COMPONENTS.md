# KROO Loyalty — Component Catalog

## 1. Brand Components (`src/components/brand/BrandAssets.tsx`)

- **`KrooLogo`**: Renders official SVG wordmarks (`primary`, `white`, `black`, `monochrome`) at exact aspect ratio without filters or shadows.
- **`KrooSymbol`**: Renders official overlapping-circles symbol (`full-color`, `white`, `terracotta`, `black`).
- **`KrooPatternOverlay`**: Renders cropped `Pattern Open.svg` or `Pattern-Alternation-Tile.svg` using `object-fit: cover` (never stretched).
- **`KrooGeometricAccent`**: Corner geometric overlap accent rotated strictly in `90°` increments (`0 | 90 | 180 | 270`).
- **`QrCodeSvg`**: Deterministic high-contrast SVG QR matrix generated from `qrCodeURL` with proper quiet zone.
- **`GeometricThumb`**: Editorial architectural vector thumbnails (`drinks`, `hours`, `public`, `room`, `focus`) avoiding generic stock imagery.

## 2. UI Primitives (`src/components/ui/`)

- **`Button`**: Variants `primary` (Terracotta), `dark` (Charcoal), `secondary`, `subtle`, `ghost`; sizes `sm | md | lg`; supports `fullWidth`, `loading`, `disabled`, `leftIcon`, `rightIcon`.
- **`Card`**: Variants `default`, `elevated`, `subtle`, `tinted`, `terracotta`, `charcoal`; optional `interactive` hover lift.
- **`Badge` & `TierBadge`**: Semantic tones (`neutral`, `terracotta`, `moss`, `mineral`, `saffron`, `apricot`, `clay`, `umber`, `dark`) plus `TierBadge` mapping `Visitor`, `Resident`, `Collaborator`, and `Visionary` to their official secondary accents.
- **`Input`**: Text input with label, optional icon, helper hint, accessible `aria-invalid`, and error message.
- **`OtpInput`**: 6-digit verification grid supporting digit auto-advance, arrow keys, backspace navigation, and full 6-digit paste.
- **`ProgressBar` & `ProgressRing`**: Smooth, functional linear and radial progress indicators with tabular percentage labels.
- **`SegmentedControl` & `FilterPills`**: Accessible tab and filter-chip groups with optional item counts.
- **`Modal`**: Centered accessible dialog supporting `Escape` key and backdrop click dismissal.
- **`SkeletonBlock` & `SkeletonScreen`**: Pulse placeholders for asynchronous loading states.
- **`EmptyState`, `ErrorState`, `SampleDataBanner`**: Standardized empty state with geometric mark, HTTP-status-aware error cards (`401/403/404/422/503`), and clearly labeled sample data badge.
- **`Toast`**: Calm non-bouncy status notification toast.

## 3. Layout Shell (`src/components/layout/`)

- **`StudioBar`**: Collapsible top Design Lab bar with quick links to Review Hub & Design System, 14-screen jumper, responsive viewport switcher (`Auto`, `1440`, `1280`, `768`, `390`), 4-persona switcher, global state simulator, and sample store reset.
- **`AppShell`**: Responsive member layout providing a `248px` desktop sidebar, tablet slide-over drawer, mobile top header, and 5-item mobile bottom navigation.

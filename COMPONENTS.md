# KROO Loyalty Design Lab — Component Catalog

## Layout (`src/components/layout/`)
- `AppShell` — 5-destination navigation (`Home`, `Rewards`, `Café`, `Bookings`, `Account`), skip-to-content link, desktop sidebar, tablet focus-managed slide-over drawer, sticky mobile header + fixed 5-tab bottom bar, visible `<h1>` on all breakpoints.
- `StudioBar` — Collapsible Design Lab bar with route switcher, 6 viewport presets (`Auto`, `1440`, `1024`, `768`, `375`, `320`), 4 sample personas, and 9 state overrides (`Normal`, `Loading`, `Empty`, `401`, `403`, `404`, `422`, `Offline Cached`, `Offline No Cache`).

## Accessible UI Primitives (`src/components/ui/`)
- `Button` — Variants `primary` (Burnt Umber AA), `secondary`, `dark`, `ghost`, `subtle`; sizes `sm`/`md`/`lg`; loading spinner.
- `Card` — Token-backed `default`, `elevated`, `subtle`, `tinted`, `terracotta`, `charcoal` variants.
- `Input` — Auto-wired `useId()` label/hint/error `aria-describedby` + accessible clear action (`onClear`).
- `Modal` — Accessible `role="dialog"` with focus trap, `Escape` close, backdrop close, 44×44px close button, and focus restoration.
- `SegmentedControl` & `TabPanel` — Accessible `role="tablist"` / `role="tab"` with arrow-key navigation + `FilterPills` (`aria-pressed`).
- `Switch` — Accessible `role="switch"` toggle with `aria-checked`, label/description linkage, and 44px touch target.
- `OtpInput` — 6-digit numeric entry supporting paste, backspace navigation, and arrow keys.
- `ProgressBar` & `ProgressRing` — Semantic `role="progressbar"` indicators.
- `Badge` & `TierBadge` — Semantic status and tier indicators.
- `Skeleton` — Screen-specific skeletons (`HomeSkeleton`, `RewardsSkeleton`, `CafeMenuSkeleton`, `CafeProductSkeleton`, `BookingsSkeleton`, `AccountSkeleton`, `ActivitySkeleton`).
- `StateViews` — `EmptyState`, `SampleDataBanner`, and honest `ErrorState` (only announces cached data when `fallbackContent` is actually rendered).
- `Toast` — Non-auto-dismissing error alerts (`role="alert"`) and timed status toasts (`role="status"`).

## Brand & Feature Components
- `BrandAssets` (`src/components/brand/`) — Official SVG `KrooLogo`, `KrooSymbol`, `KrooPatternOverlay` (with fallback), `KrooGeometricAccent` (90° steps), deterministic `QrCodeSvg`, and `GeometricThumb`.
- `FullQrModal` (`src/components/brand/`) — Shared full-screen Member Check-In QR modal with copy-to-clipboard Member ID.
- Feature views inside `src/features/{auth,dashboard,rewards,cafe,bookings,account,lab}`.

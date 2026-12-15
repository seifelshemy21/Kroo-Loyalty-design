# KROO Loyalty — Design Lab (Phase 1)

Interactive editorial prototype for the **KROO Loyalty** private member portal built with React 19, TypeScript, Vite, and Tailwind CSS.

> **Scope Boundary:** Phase 1 Design Lab (`design-lab/`). Do not modify `app/` (reserved for Phase 2 production implementation). No live API or Supabase instance is connected. Official KROO brand assets inside `public/brand/` are tracked in Git and approved for Design Lab and production builds.

---

## Information Architecture (5 Destinations)

| Destination | Route | Purpose |
|---|---|---|
| **Home** | `/` | Available points balance, current tier, rolling tier progress, Check-In QR shortcut, active benefits, quick Café/Bookings links, and recent activity preview |
| **Activity** | `/activity` | Full chronological timeline backing Home’s Recent Activity preview (`?category=points\|visit\|cafe\|invoice`) |
| **Rewards** | `/rewards` | Unified rewards catalog (`?tab=catalog`), preview-before-confirm redemption flow, points ledger (`?tab=history`), and tier rules (`?tab=tiers`) |
| **Café** | `/cafe` | Strictly **read-only** digital menu with category chips, search, 2-column mobile grid (`320px`/`375px`), and read-only item details (`/cafe/product/:id`) |
| **Bookings** | `/bookings` | Smart-default Upcoming and Previous room reservations (`?tab=upcoming\|previous`) with detail modal |
| **Account** | `/account` | Member profile (`?tab=overview`), patterned Membership Card & QR (`?tab=card`), Billing & Invoices (`?tab=billing`), and Preferences (`?tab=settings`) |

Supporting authentication & lab views:
- **Email Sign-In** (`/auth`) & **6-Digit OTP Verification** (`/auth/otp`) — any 6 digits sign in; `000000` tests invalid OTP
- **Design Review Hub** (`/review`) — screen inventory, persona switcher, viewport preview (`1440`, `1024`, `768`, `375`, `320`), and state simulator
- **Design System** (`/design-system`) — brand tokens, WCAG 2.2 AA contrast pairings, typography, and accessible UI primitives

---

## Architecture (`UI → hooks → services/mock → mocks`)

- `src/app/` — Root `App.tsx` workspace and History API route mapping
- `src/features/` — Modular feature folders (`auth`, `dashboard`, `rewards`, `cafe`, `bookings`, `account`, `lab`)
- `src/hooks/` — Feature data hooks (`useHomeData`, `useActivityData`, `useRewardsData`, `useCafeMenu`, `useBookingsData`, `useAccountData`) + cache-aware `useAsyncData`
- `src/services/mock/` — Async mock service layer (`authService`, `krooApiService`, `cafeService`, `mockControl`)
- `src/mocks/` — Official loyalty rule tables, 4 sample member personas, and illustrative Café items
- `src/components/` — Reusable UI primitives, Lucide-style icons, layout shell, and official SVG brand renderers
- `src/lib/` — History API router (`router.tsx`), formatters, and responsive helpers
- `src/styles/` — Centralized tokens (`tokens.css`, `fonts.css`) and Tailwind utilities (`index.css`)

---

## Running & Verifying

```bash
npm run dev      # Local dev server
npm run lint     # ESLint + React 19 hooks checks
npm run build    # TypeScript tsc -b + Vite production build
```

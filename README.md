# KROO Loyalty — Phase 1 Design Lab

Interactive Editorial Minimal prototype for **KROO Loyalty**, built strictly from the official KROO Developer Guide v1.0 and KROO Brand Kit.

## Scope & Architecture Rules

- **Phase 1 Only**: `/design-lab` is a standalone interactive prototype and visual UX reference. Production React development in `/app` has not started and remains isolated.
- **No Real Credentials or Member Data**: No Supabase keys, production endpoints, or real KROO customer records exist anywhere in `/design-lab`. All data uses clearly labeled `@kroo.test` sample accounts.
- **Service-Driven UI**: Screens and UI components (`src/screens/`, `src/components/`) never import directly from `src/mocks/`. Every view consumes asynchronous methods from `src/services/` (`authService`, `krooApiService`).

## Quick Start

```bash
cd design-lab
npm install
npm run dev
```

Build and lint verification:

```bash
npm run build
npm run lint
```

## Sample Test Accounts

| Persona | Email | Tier | Starting State |
| --- | --- | --- | --- |
| Nour Hassan | `nour.sample@kroo.test` | Collaborator | 24 pts, 2 free drinks, 3.5 free hours, 1,250 EGP open |
| Karim Mansour | `karim.sample@kroo.test` | Visionary | 7 pts (`< 10` spend rule), 5 free drinks, 0 EGP open |
| Salma Fathy | `salma.sample@kroo.test` | Resident | 4 pts, 1 free drink, 450 EGP open |
| Omar Tarek | `omar.sample@kroo.test` | Visitor | 0 pts, empty history/bookings/invoices |
| Unregistered | `visitor.unregistered@example.com` | — | Tests HTTP 401 non-member flow |

OTP verification accepts any 6-digit code except `000000` (which simulates an invalid or expired OTP).

## Brand Kit & Asset Storage

Official brand files live inside `design-lab/public/brand/`, which is listed in `.gitignore` per the Developer Guide so proprietary brand assets are not committed to public repositories.

## Documentation Index

- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — Colors, typography, spacing, radii, breakpoints, motion, and brand rules
- [SCREEN_INVENTORY.md](./SCREEN_INVENTORY.md) — All 12 member screens + Design Review & Design System views
- [MOCK_API_CONTRACT.md](./MOCK_API_CONTRACT.md) — Async service interface, endpoints, error codes, and Phase 2 swap guide
- [COMPONENTS.md](./COMPONENTS.md) — Brand, UI primitive, and layout component catalog

## Brand Notice

KROO's name, logo and brand assets © KROO Creative Collective. All rights reserved; not covered by this repository's license.

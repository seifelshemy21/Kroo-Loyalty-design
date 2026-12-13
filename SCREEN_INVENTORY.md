# KROO Loyalty — Screen Inventory

Every screen reads asynchronously through `src/services/` and supports **Normal**, **Loading Skeleton**, **Empty**, **Error (401/403/404/422/Offline)**, **Success**, and **Disabled** states.

## Studio & Review Screens

| ID | Screen | Purpose |
| --- | --- | --- |
| `design-review` | Design Review Hub | Central index with screen inventory, 1-click persona launcher, viewport switcher (`1440`/`1280`/`768`/`390`), and global error/state simulator. |
| `design-system` | Design System Showcase | Live documentation of official color tokens, Red Hat Display & Rubik specimens, logo/pattern rules, and interactive UI components. |

## Member Application Screens

| # | ID | Screen | Primary Endpoints | Key Interactions & States |
| --- | --- | --- | --- | --- |
| 01 | `auth-email` | Email Sign-In | `authService.sendOtp` | Minimal centered card with KROO logo, `"Welcome back"`, `"Sign in to access your KROO membership."`, email input, and Continue CTA. |
| 02 | `auth-otp` | 6-Digit OTP Verification | `authService.verifyOtp`, `GET /me` | 6-box keyboard/paste OTP input, 45s countdown resend timer, `000000` invalid-code simulation, non-member `401` message. |
| 03 | `overview` | Member Overview Dashboard | `GET /members/{email}`, `/points`, `/points/history` | Points hero card, current tier card, rolling points & active days progress bar, quick QR card, credits summary, open balance, recent history. |
| 04 | `membership-card` | Membership Card & QR | `GET /members/{email}` | Patterned Terracotta digital card, full-screen front-desk QR modal, live balances, tier perks checklist, active plans & hour packages. |
| 05 | `loyalty-tiers` | Loyalty & Tiers | `GET /members/{email}`, `/points` | Radial progress ring, rolling window points & active days bars, tier-protection policy note, 4-tier matrix (`Visitor` to `Visionary`). |
| 06 | `points-history` | Points History | `GET /members/{email}/points/history` | KPI summary, `All / Earned / Spent` pills, live search across all 9 official history types, newest-first chronological list. |
| 07 | `rewards` | Rewards Catalog | `GET /members/{email}/points`, `GET /members/{email}` | Live balance & max-10 spend banner, `In-app credits` vs `Front-desk discounts` filter, 4 perk cards with eligibility rules, expandable 1–10 matrix. |
| 08 | `redeem-preview` | Redemption Preview & Confirm | `POST /charges/redeem-points` | Calls `preview: true` first, shows exact deduction and credit increase, confirms live redemption, updates store & shows receipt. |
| 09 | `bookings` | Room Bookings | `GET /members/{email}/bookings` | Filter by `All / Upcoming / Completed / Cancelled`, search by room/branch, Booking Detail modal with tier discount breakdown. |
| 10 | `activity` | Member Activity | `GET /members/{email}/page`, `/bookings` | Segmented view (`All / Visits / Café orders / Invoices`) showing branch visits, credited drinks, and invoice events. |
| 11 | `payments` | Payments & Invoices | `GET /open-balance`, `/payments`, `/invoices` | Open balance hero + front-desk settlement modal, `Payments` / `Invoices` segmented tabs, itemized Invoice Detail modal. |
| 12 | `profile` | Member Profile | `GET /me`, `GET /members/{email}` | Read-only desk-managed member details, local notification toggles, Arabic-readiness indicator, support contact, sign out. |

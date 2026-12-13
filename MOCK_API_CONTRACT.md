# KROO Loyalty — Mock API Contract & Phase 2 Migration Guide

## Architecture Separation

```text
Screens & Components (src/screens/, src/components/)
        │  async calls only (no direct mock imports)
        ▼
Service Interfaces & Implementations (src/services/)
        │  simulated latency + state overrides
        ▼
Isolated Mock Store & Rules Engine (src/mocks/)
```

In Phase 2 (`/app`), replace the implementations inside `src/services/authService.ts` and `src/services/krooApiService.ts` with `@supabase/supabase-js` and `fetch()` against `https://shgdlnjxztofsbjderpd.supabase.co/functions/v1/api` while keeping `src/services/types.ts` and `src/types/api.ts` intact.

## Auth Service (`AuthService`)

- `sendOtp(email)` — validates email format (`422` on invalid), simulates `supabase.auth.signInWithOtp({ email })`.
- `verifyOtp(email, code)` — validates 6 digits (`422` on incomplete, `401` for `000000`), establishes mock session token, then verifies membership via `GET /me`.
- `getSession()` / `signOut()` / `switchSampleSession(personaId)` — manages active prototype session.

## Member API Service (`KrooApiService`)

| Method | Endpoint | Behavior & Rules |
| --- | --- | --- |
| `getMe()` | `GET /me` | Returns `{ role, email, fullName, branch, branchName }`. Throws `401` if unregistered or signed out. |
| `getMemberProfile(email)` | `GET /members/{email}` | Enforces self-email (`403` otherwise). Returns profile, credits, `qrCodeURL`, rolling `tier` progress, `activePlans`, `hourPackages`, `openBalance`. |
| `getMemberPoints(email)` | `GET /members/{email}/points` | Dynamically computes `spend` (`min(points, 10)`) and eligibility/values for all 4 perks from exact Developer Guide lookup matrix. |
| `getPointsHistory(email)` | `GET /members/{email}/points/history` | Returns newest-first events across all 9 official types (`checkin`, `referral_given`, `referral_received`, `opening_balance`, `adjustment`, `public_area`, `room_hours`, `drinks`, `hours`). |
| `getMemberPage(email)` | `GET /members/{email}/page` | Returns member visits, café orders, and invoices. |
| `getBookings(email)` | `GET /members/{email}/bookings` | Returns room reservations with tier discount breakdown. |
| `getPayments(email)` | `GET /members/{email}/payments` | Returns settled payment records. |
| `getInvoices(email)` | `GET /members/{email}/invoices` | Returns invoices with line items and tier discounts. |
| `getOpenBalance(email)` | `GET /members/{email}/open-balance` | Returns current EGP amount due and unpaid invoice count. |
| `redeemPoints(req)` | `POST /charges/redeem-points` | With `preview: true`, computes points cost and updated balances without mutating. Without `preview`, mutates live store for `All Drinks` / `Free Hours` and prepends a `spent` item to history. Throws `422` on `0` points or ineligible perk. |

## Error Handling Contract

All errors throw `KrooApiError(status, error, cachedAt?)`:
- `401`: Unauthenticated, expired code, or email not registered as a KROO member.
- `403`: Requesting another member's email or staff-only action.
- `404`: Resource not found (displays calm empty state).
- `422`: Validation or loyalty-rule block (displays `error` message directly).
- `503`: Simulated offline state showing cached timestamp fallback.

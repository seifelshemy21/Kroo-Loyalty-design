# KROO Loyalty Design Lab — Mock API Contract

All mock services live in `src/services/mock/` and are consumed exclusively through feature hooks in `src/hooks/`. UI components never import from `src/mocks/` directly.

## Core Member API (`krooApiService`)

- `getMe(): Promise<MeResponse>`
- `getMemberProfile(email: string): Promise<MemberProfileResponse>`
- `getMemberPoints(email: string): Promise<PointsSummaryResponse>` — Applies the 10-point maximum per redemption and returns dynamically calculated perks (`All Drinks`, `Free Hours`, `Public Area`, `Room Hours`).
- `getPointsHistory(email: string): Promise<PointsHistoryItem[]>`
- `getMemberPage(email: string): Promise<MemberPageResponse>`
- `getUnifiedActivity(email: string): Promise<UnifiedActivityItem[]>` — Combines `pointsHistory`, `visits`, `cafeOrders`, and `invoices` sorted newest-first so Home preview and `/activity` match identically.
- `getBookings(email: string): Promise<BookingRecord[]>`
- `getPayments(email: string): Promise<PaymentRecord[]>`
- `getInvoices(email: string): Promise<InvoiceRecord[]>`
- `getOpenBalance(email: string): Promise<OpenBalanceResponse>`
- `redeemPoints(request: RedeemPointsRequest): Promise<RedeemPointsResponse>`
  - When `preview: true`, computes new points & credits **without mutating store state**.
  - When `preview: false`, deducts points (`min(availablePoints, 10)`), updates drink/hour credits, and prepends a `spent` record to `pointsHistory` (or returns HTTP `422` for front-desk-only perks lacking an active visit link).

## Read-Only Café Menu Service (`cafeService`)

- `getCategories(): Promise<CafeCategory[]>` — Data-driven menu categories (`All`, `Hot Coffee`, `Cold Coffee`, `Tea`, `Fresh Drinks`, `Bakery`, `Snacks`).
- `getProducts(query?: CafeMenuQuery): Promise<CafeProduct[]>` — Filters illustrative Café items by category and search query.
- `getProductById(id: string): Promise<CafeProduct>` — Returns full item details or throws HTTP `404`.

> **Café Boundary:** No cart, checkout, order submission, pickup branch, or payment endpoints exist in `cafeService`.

## Mock Auth (`authService`)

- `sendOtp(email)` — Validates email format (`422` on invalid) and simulates sending a 6-digit OTP.
- `verifyOtp(email, code)` — Accepts any 6-digit code except `000000` (which throws `401` to test error handling). Registered sample personas resolve to full member datasets (`nour.sample@kroo.test`, `karim.sample@kroo.test`, `salma.sample@kroo.test`, `omar.sample@kroo.test`).

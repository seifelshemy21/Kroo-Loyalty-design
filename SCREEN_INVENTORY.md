# KROO Loyalty Design Lab — Screen Inventory

This prototype implements the streamlined 5-destination member architecture with URL-synchronized tabs and strictly read-only Café browsing.

| Screen / View | Route & Params | Role in Experience |
|---|---|---|
| **Email Sign-In** | `/auth` | Minimal member entry with official KROO logo, `"Welcome back"`, email validation, Continue CTA, and `"Your account is protected."` |
| **6-Digit OTP Verification** | `/auth/otp` | 6-digit OTP entry, resend countdown, invalid code alert (`000000`), loading state, and redirect to `/` |
| **Home** | `/` | Greeting + branch context, Points Hero, Tier summary bar, Check-In QR card + modal, Active Benefits, Quick Actions (Café & Bookings), and 4-item Recent Activity preview |
| **Activity** | `/activity?category=` | Full unified feed (`points`, `visit`, `cafe`, `invoice`) with category pills and search; exact backing dataset for Home preview |
| **Rewards** | `/rewards?tab=catalog\|history\|tiers` | Contextual points summary, 4 KROO reward cards + 1–10 spend matrix, non-deducting preview modal + live confirmation, points history ledger, and 4-tier guide |
| **Café Menu (Read-Only)** | `/cafe?category=&q=` | Digital menu browsing with data-driven category filters, search, availability status, and strict 2-column mobile grid (`320px`/`375px`). **No cart, checkout, ordering, or quantity selectors.** |
| **Café Product Detail (Read-Only)** | `/cafe/product/:id` | Full item description, EGP price, availability, optional sizes/variations, ingredients, and dietary tags |
| **Bookings** | `/bookings?tab=upcoming\|previous` | Smart-default Upcoming vs. Previous reservations (prevents false empty state when only past bookings exist), search, and booking detail modal |
| **Account** | `/account?tab=overview\|card\|billing\|settings` | Profile details & plans, patterned dark Membership Card & full QR modal, Open Balance + Invoices + Payments, and local notification switches |
| **Design Review Hub** | `/review` | Interactive index, sample persona switcher (`Nour`, `Karim`, `Salma`, `Omar`), viewport frames, and global state simulator |
| **Design System** | `/design-system` | Official brand colors, contrast guidance, typography (`Red Hat Display`, `Rubik`, `Young Serif`), and live interactive component gallery |

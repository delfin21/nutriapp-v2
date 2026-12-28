# NutriApp 2.0 — Application Sitemap & Navigation

**Milestone:** M01-02  
**Version:** 1.4 — Accepted baseline plus supporting policy/help paths; all five design preview batches approved, implementation responsive QA pending  
**Date:** 27 December 2026  
**Baseline:** Approved PRD v1.0, approved roadmap, all 23 original Figma screenshots.  
**Rule:** Existing screen design is preserved; missing screens extend the original style and receive owner approval. No implementation has started.

## 1. Navigation hierarchy

- Public website
  - Home (hero, featured crops, about, feedback and footer)
  - Shop (search, category, location and price)
    - Product details
    - Farmer shop
  - About Us (homepage section)
  - Contact Us (public contact page)
  - Help center (proposed FAQ)
  - Footer policies (proposed): Privacy, Terms and Conditions, Returns and Refunds, Buyer Protection
  - Login / Register
    - Forgot password / Reset password / Auth callback
- Buyer
  - Shared storefront navigation
  - Cart → Checkout → Payment result
  - Account
    - Profile
    - Orders / Order details / Return request
    - Payment history
    - Saved addresses
    - Password and security
  - Messages / Conversation
  - Notifications
- Farmer
  - Dashboard
  - Profile
    - Personal and business information
    - Verification
    - Demo earnings (original payout design)
    - Business address
  - Products / Create product / Edit product
  - Orders / Order details
  - Messages / Conversation
  - Sales report / Analytics
  - Notifications
  - Settings / Security
  - Help
- Admin (new designs; use farmer dashboard style)
  - Dashboard
  - User management
  - Farmer verification
  - Product approval/management
  - Order and payment monitoring
  - Held funds / eligible releases / release history
  - Return/refund requests
  - Reviews and moderation
  - Sales reports
  - Audit/activity logs
  - Account settings
- Shared system states
  - Not found, forbidden, loading, empty, error, maintenance/unavailable and demo-mode indicator

## 2. Public and authentication routes

| Route | Access | Figma reference / design treatment | Priority |
|---|---|---|---|
| / | Public | Homepage.png + Desktop - 2.png; compose original landing sections | P0 |
| /shop | Public | BUYER'S DASHBOARD PART 2.png; guest/buyer header differs only by auth controls | P0 |
| /products/[id] | Public | New: extend product card style with detail, images, price/unit, stock and verified shop | P0 |
| /shops/[slug] | Public | BUYER'S DASHBOARD PART 3.png; farmer public storefront | P0 |
| /#about | Public | Desktop - 2.png; About section on homepage | P0 |
| /contact | Public | New: original Contact Us nav destination, no unapproved external form sending required | P1 |
| /help | Public | Proposed shared FAQ/help center; footer and Contact Us links | P1 |
| /policies/privacy | Public | Proposed standalone draft privacy page | P0 |
| /policies/terms | Public | Proposed terms and conditions page | P0 |
| /policies/returns | Public | Proposed returns and refunds page | P0 |
| /policies/buyer-protection | Public | Proposed simulated buyer protection explanation | P0 |
| /login | Guest | New: match homepage brand | P0 |
| /register | Guest | New: buyer/farmer role selection only | P0 |
| /forgot-password | Guest | New: authentication form pattern | P0 |
| /reset-password | Authorized reset flow | New: authentication form pattern | P0 |
| /auth/callback | Auth flow | Server route; verified exchange/redirect; not standalone screen | P0 |

No arbitrary external redirect targets; after login route to validated intended destination or role-specific default. Admin login uses the same auth system but creation is not public. Public product/shop reads return approved, safe fields only.

## 3. Buyer routes

| Route | Figma reference / design treatment | Priority |
|---|---|---|
| /cart | ADD TO CART.png | P0 |
| /checkout | ADD TO CART-1.png; original layout, Xendit test only | P0 |
| /checkout/result | New: verified server state, success/pending/failure/expiry, link to order | P0 |
| /account | BUYER'S PROFILE.png; profile and sidebar | P0 |
| /account/orders | BUYER'S PROFILE-1.png | P1 |
| /account/orders/[id] | New: extend order list; line items, fulfillment, required receiving photo, confirm satisfaction/report issue, held/released status | P0 |
| /account/orders/[id]/return | New: refund/return request form linked to paid eligible seller order | P1 |
| /account/payments | BUYER'S PROFILE 2.png; adapt to demo payment records; no card/bank data | P1 |
| /account/addresses | BUYER'S PROFILE 3.png and BUYER'S PROFILE 5.png; add/edit dialog or form | P0 |
| /account/security | BUYER'S PROFILE 4.png; only supported security settings | P1 |
| /messages | MESSAGES.png | P1 |
| /messages/[id] | Same inbox layout with selected conversation; on mobile detail-first | P1 |
| /notifications | New: shared notification pattern | P1 |

Buyer menu: Home, Shop, About Us, Contact Us; utility icons for notifications, messages, cart and account. Account sidebar preserves original navigation. Order detail is P0 so core checkout can be verified before full order-history UI.

## 4. Farmer routes

| Route | Figma reference / design treatment | Priority |
|---|---|---|
| /farmer | seller dashboard.png; preserve KPI cards, sales chart and best selling | P0 dashboard shell; P1 live metrics |
| /farmer/profile | seller dashboard 2.png | P0 |
| /farmer/verification | seller dashboard 3.png; synthetic verification | P0 |
| /farmer/earnings | seller dashboard 4.png; use original payout layout: simulated held, eligible, released and disputed amounts; no withdrawals/bank credentials | P1 |
| /farmer/address | seller dashboard 5.png | P0 |
| /farmer/products | seller dashboard 6.png | P0 |
| /farmer/products/new | New: farmer table/form style | P0 |
| /farmer/products/[id]/edit | New: same product form pattern | P0 |
| /farmer/messages | seller dashboard 7.png | P1 |
| /farmer/messages/[id] | Same inbox layout with selected thread | P1 |
| /farmer/orders | seller dashboard 8.png | P0 |
| /farmer/orders/[id] | New: order detail, required shipment photo upload, allowed status transitions, buyer notes and acceptance status | P0 |
| /farmer/settings | seller dashboard 9.png + seller dashboard 10.png; preserve supported security elements, fill incomplete frame only for supported features | P1 |
| /farmer/analytics | Extend seller dashboard.png report style | P1 |
| /farmer/notifications | New: same notification pattern within farmer layout | P1 |
| /farmer/help | New: simple demo help/FAQ matching seller style | P1 |

Sidebar follows original Dashboard, Profile, Products, Orders, Messages, Settings, Help and Log Out. Profile contains sub-navigation to verification, earnings, address; analytics accessible from report card. Unverified farmers may see profile and verification but product creation/publication remains restricted. Farmer cannot read another seller's private listing draft/order or buyer conversations unrelated to that farmer.

## 5. Admin routes (all new design references)

| Route | Screen intent | Priority |
|---|---|---|
| /admin | Overview + pending approvals/operational counts | P0 shell; P1 complete metrics |
| /admin/users | User management, authorized moderation and account state | P1 |
| /admin/verifications | Farmer verification queue; approve/reject rationale | P0 |
| /admin/verifications/[id] | Restricted verification review detail | P0 |
| /admin/products | Product approval and moderation queue | P0 |
| /admin/products/[id] | Product details, approve/reject rationale | P0 |
| /admin/orders | Order list/status monitoring and filter | P0 |
| /admin/orders/[id] | Restricted order and payment details | P0 |
| /admin/payments | Test-payment ledger, reconciliation status and event references | P0 |
| /admin/fund-releases | Simulated allocation queue: held, eligible, released, disputed; admin authorizes only eligible amount | P0 |
| /admin/fund-releases/[id] | Review both private evidence records, buyer acceptance, release history; no override | P0 |
| /admin/returns | Return/refund review queue | P1 |
| /admin/returns/[id] | Case details and reviewed resolution | P1 |
| /admin/reviews | Review moderation | P1 |
| /admin/reports | Aggregate sales and reports | P1 |
| /admin/audit | Audit/activity records | P1 |
| /admin/settings | Own admin profile/security settings | P1 |

Use the original farmer sidebar and dashboard conventions, while adapting labels and content to the admin role. No private real identity documents in public demo. Admin preview needs restricted/sandboxed access; unrestricted admin credentials must not be published.

## 6. System and service endpoints (not visual pages)

- Auth callback and password-recovery handling.
- Server-side checkout creation and Xendit authenticated webhook endpoint.
- Server-only payment reconciliation and restricted moderation/order mutations as architecture requires.
- Next.js not-found page, route error/loading boundaries, forbidden response and generic unavailable/error states.

These endpoints will be finalized with the ERD and architecture, not linked in site navigation. Do not expose private keys or mark payment complete through the result page alone.

## 7. Layout grouping (proposed Next.js structure)

| Layout | Route scope | Shared components |
|---|---|---|
| Storefront | Public pages and buyer shopping | Original green header, nav, product grid/cards, search, footer |
| Auth | Login/register/recovery | Branded form, validation/errors |
| Buyer account | /account and child routes | Original account/sidebar + profile form and data panels |
| Buyer messaging | /messages and selected thread | Original inbox/message layout |
| Farmer | /farmer and children | Original seller sidebar, header, KPI tiles, table, forms |
| Admin | /admin and children | Shared seller-style dashboard shell with admin nav |
| System states | All layouts | Brand-consistent loading/error/empty/forbidden states |

Use App Router route groups for organization without changing public URLs. Components are shared where visual/functionally coherent. Role-specific layouts do not replace RLS or server-side authorization.

## 8. Key user journeys

**Guest → buyer purchase:** Home → Shop → Product detail → Add to cart → Sign in when necessary → Cart → Checkout → Xendit test checkout → Payment result → Seller order detail. Pending or failed results provide an honest status and supported retry path.

**Farmer onboarding:** Register (Farmer) → Profile → Verification → Admin approval → Product creation → Submit → Admin approval → Public marketplace. Unverified states show explanatory status and next action.

**Admin verification:** Admin dashboard → Verification queue → Review synthetic verification → Approve/reject → Farmer notified. Repeat separate workflow for product approval.

**Fulfillment:** Verified test payment → simulated seller allocation held → Farmer uploads shipment evidence → Shipped → Buyer uploads receiving evidence → confirms receipt → Accept satisfactory products OR report issue → admin releases eligible allocation only after explicit acceptance; an open case or missing acceptance keeps funds held. Payment, fulfillment, acceptance and release are separate. Refund eligibility remains to be confirmed in M01-03.

**Messaging:** Buyer opens farmer shop or authorized order → conversation → realtime messages → in-app notifications. Farmer uses own role-based inbox.

## 9. Missing design work — M01-04 backlog

Design only screens not provided: authentication plus recovery, product detail, buyer order detail and return form, Xendit test payment result, farmer add/edit product, farmer order detail, farmer analytics extension, admin suite including held fund release queue and evidence review, shipping/receipt evidence form and acceptance/problem action, help/contact, notification and generic system states; responsive versions for all existing desktop screens.

Create previews in the same forest-green/mint/white style. Reuse original design elements with owner review and asset rights confirmed. User approves new designs and significant changes before implementation. No screenshots containing personal or payment information to be published. All five preview batches (authentication, buyer, farmer, admin and supporting pages) have been approved. Final policy wording awaits separate review. Responsive concepts are not a replacement for implementing and testing all original screens at supported widths.

## 10. Acceptance checklist — sitemap

- [x] All 23 original export filenames mapped to existing screen(s).
- [x] Public, buyer, farmer and admin navigation defined.
- [x] Core workflow routes and route access levels mapped.
- [x] Missing-screen design backlog identified.
- [x] P0/P1 scope separated; native app/courier/live money excluded.
- [x] Owner accepted proposed sitemap on 27 December 2026; supporting paths and demo payment history are included.
- [ ] Finalize business rules (M01-03), especially refund/delivery, stock reservation and listing reapproval. Owner-confirmed buyer protection, both photo checkpoints and admin-controlled release added; supporting-page designs approved; formal policy wording remains pending.
- [ ] Validate route group and middleware strategy during technical architecture.
- [ ] Convert sitemap and design backlog to GitHub issues; repo not yet created.

All paths are proposed, and changes to them are tracked in PRs once the repository exists.

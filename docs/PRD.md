# NutriApp 2.0 — Product Requirements Document

**Version:** 1.2 — Approved baseline; owner decisions recorded; delivery and external readiness deferred  
**Date:** 27 December 2026  
**Milestone:** M01-01; feeds into M01-02 (sitemap) and M01-03 (business rules)  
**Status:** Product requirements and listed approval defaults accepted by owner on 27 December 2026. Planning only; GitHub repository initialized, no application or deployment yet.

## 1. Vision and purpose

NutriApp is a marketplace connecting Philippine smallholder farmers directly with households, restaurants, supermarkets and other buyers. It aims to reduce dependence on intermediaries and improve product discovery, communication, sales management and data-informed decisions.

Version 2.0 rebuilds the 2025 FEU Alabang capstone from scratch as a responsive full-stack web application, preserving the original team's UI designs and supporting an employer-ready, non-commercial demonstration. It does not claim measured real-world income improvement or commercial readiness.

### Product goals

- G01 — Buyers discover approved produce and purchase it through verified test checkout.
- G02 — Farmers create listings, control stock, manage orders and analyze sales.
- G03 — Admins verify farmers, moderate product listings and oversee platform activity.
- G04 — Buyers and farmers communicate directly and review completed transactions.
- G05 — Show employers competent software architecture, security, testing, GitHub collaboration and deployment practices.
- G06 — Faithfully implement the original Figma design; create missing pages using its existing visual language.

### Release success criteria (proposed targets, not measurements)

| Outcome | Acceptance |
|---|---|
| Core journeys | Buyer checkout, farmer verification/listing approval, order fulfillment, eligible review and messaging work end-to-end with synthetic data |
| Payment integrity | Valid provider test events reconcile; invalid, duplicate or amount-mismatched events cannot falsely mark an order paid |
| Authorization | Cross-account, role escalation and unauthorized mutation tests pass |
| Quality | Required CI checks green, critical automated workflows pass, no open release-blocking defect |
| Accessibility | Key tasks work with keyboard and on desktop/tablet/mobile; labels, errors and focus visible |
| Employer handoff | Verified public demo URL, documented repository, setup instructions, QA results, screenshots and release notes |

## 2. Inputs and confirmed decisions

Sources:
- Original FEU Alabang capstone manuscript (2025), NutriApp. Chapters 1, 3, 4 and 5 establish objectives, architecture, features, limitations and recommendations.
- Original Figma ZIP export, 23 desktop-oriented PNG screens reviewed. These establish visual references, not precise font names or asset license rights.
- NutriApp 2.0 Roadmap v1.0 and subsequent conversation decisions.

| Area | Confirmed |
|---|---|
| Platform | Responsive web app, rebuilt from scratch |
| Frontend/backend | Next.js + TypeScript |
| Styling/components | Tailwind CSS + shadcn/ui customized to original Figma |
| Data/services | Supabase PostgreSQL, Auth, Storage and Realtime |
| Payment | Xendit test mode; exclude PayMongo; simulated admin-controlled per-seller allocation held until buyer accepts and admin authorizes release |
| Fulfillment proof | Mandatory farmer shipping photo and customer receiving photo; no release before buyer confirms satisfaction |
| Hosting | Vercel initial portfolio demo |
| Development | GitHub tracking for every feature, fix, test and documentation change |
| Design | Preserve existing pages; extend missing pages using the same design language; significant changes require owner approval |
| Users | Buyer, Farmer/Seller, Admin |
| Launch | Non-commercial portfolio demonstration with synthetic data, not actual marketplace transactions |

The capstone's original Android implementation is replaced initially by responsive web. FCM notifications are replaced initially by in-app notification functionality. Real courier logistics remain outside the demo, consistent with the original limitations. Live payments, seller settlement, native apps and ML predictions are deferred.

## 3. Users and permissions

| User | Purpose | Access scope |
|---|---|---|
| Guest | Discover products before signing up | Approved listings and public shops, no private information |
| Buyer | Shop, checkout, track order and contact growers | Own profile, addresses, cart, checkout, orders, messages and eligible reviews |
| Farmer | Reach buyers, manage stock and fulfill orders | Own verification, shop, products, stock, seller orders, messages and analytics |
| Admin | Review accounts/listings and oversee platform | Authorized verification, product moderation, support actions, reports and audit trail |

Proposed account policy: one primary role per account in the initial release; only controlled server-side provisioning can assign admin. Authorization must be enforced at the server and database/storage layers, not merely by hiding buttons.

## 4. Release scope

| Priority | Scope |
|---|---|
| P0 — Core MVP | Authentication, role enforcement, verification and approval, catalog, cart, order creation, Xendit test checkout, inventory, fulfillment, minimum admin controls, core tests |
| P1 — Portfolio release | Messaging, notifications, reviews, analytics, rule-based insights, reports, audit, responsive states, full QA and deployment documentation |
| P2 — Later | Android/iOS, offline access, courier booking/tracking, actual payments/settlement, productive ML forecasts and official market data |

No actual funds, seller payouts, bank information collection, marketplace commissions or live delivery promises in the portfolio release. Held/eligible/released seller amounts are fictional internal ledger entries. Any real escrow/custody/payout requires separate provider and regulatory readiness verification.

## 5. Functional requirements with acceptance criteria

Each requirement ID maps to one or more GitHub issues and tests. Proposed rules remain subject to review in Section 6.

### Authentication and profile — M03

| ID / Priority | Requirement and acceptance criteria |
|---|---|
| AUTH-01 / P0 | Register as buyer or farmer. Valid input creates the intended profile; invalid fields produce accessible errors. A user cannot assign admin via signup or API payload. |
| AUTH-02 / P0 | Login, logout, password recovery and configured email confirmation function. Unauthorized or anonymous visitors cannot access protected resources. |
| AUTH-03 / P0 | User can update own profile and addresses; validation and ownership enforced. Public shop does not reveal private address/contact details unnecessarily. |
| AUTH-04 / P0 | Role-based navigation and dashboards. Direct URL/API requests and database queries cannot bypass permissions. |
| AUTH-05 / P1 | Security settings reflect real functionality. Unsupported two-factor controls are hidden or explicitly unavailable, not represented as implemented. |

### Farmer onboarding, products and stock — M04

| ID / Priority | Requirement and acceptance criteria |
|---|---|
| FARM-01 / P0 | Farmer completes shop details and submits synthetic verification. Authorized admin approves/rejects with reason. Unverified farmers cannot publish products. |
| FARM-02 / P0 | Verified farmer creates and edits own listings with categories, price in PHP, unit, quantity, images, description and location. Invalid values and unauthorized changes fail. |
| FARM-03 / P0 | Admin reviews submitted products before publication. Pending/rejected/archived listings are not publicly purchasable; rejected listing can be corrected/resubmitted. |
| FARM-04 / P0 | Farmer manages own inventory and archives products where allowed. Existing order item price/quantity snapshots survive later edits or archival. |
| FARM-05 / P0 | Restricted verification uploads and separate authorized public product media; validate type/size and ownership; use synthetic verification documents only. |
| FARM-06 / P1 | Farmer dashboard reports own order count, unread messages, refunds, sold-out inventory and sales; figures reconcile and do not disclose other sellers' private data. |

### Buyer marketplace and cart — M05

| ID / Priority | Requirement and acceptance criteria |
|---|---|
| BUY-01 / P0 | Browse landing page, search approved produce, filter by crop, location and price, and sort supported results. Non-public listings not returned. |
| BUY-02 / P0 | Product detail and farmer shop show public information, price/unit and availability. Out-of-stock items cannot proceed to checkout. |
| BUY-03 / P0 | Buyer adds/updates/removes items in own persistent cart. Quantity positive and unit-compatible, stock verified server-side. |
| BUY-04 / P0 | Checkout presents seller-grouped line items, PHP totals, delivery charges, address and notes. Server recalculates price/stock; changed price requires buyer review. |
| BUY-05 / P0 | Multi-seller cart creates parent checkout and seller-specific orders, with one test payment linked to checkout; sellers see only their allocations. |
| BUY-06 / P0 | Checkout atomically reserves stock and snapshots prices/quantities; concurrent purchases and retry submissions do not oversell or duplicate orders. Expired reservations released once. |
| BUY-07 / P1 | Buyer sees own purchase history, detail and payment/fulfillment status. Other accounts cannot read it. |

### Payment and fulfillment — M06

| ID / Priority | Requirement and acceptance criteria |
|---|---|
| PAY-01 / P0 | Initiate hosted Xendit test checkout via server-side integration. No real money or card/CVV collection in NutriApp; clear demo labels. |
| PAY-02 / P0 | Receive authenticated provider events, verify reference, amount, currency and payment state; idempotent processing. Client redirect is not proof of payment. |
| PAY-03 / P0 | Handle pending, successful, failed, expired and duplicate payment events; out-of-order and late-success events reconcile safely instead of silently fulfilling an unreserved order. |
| PAY-05 / P0 | After verified test payment create simulated held allocation per seller order. Only explicit buyer acceptance with both required photo records and no open dispute makes the remaining allocation release-eligible. Only authorized admin may perform idempotent simulated release. No actual custody/payout, timer-triggered release or release of another seller when one order accepted. |
| PAY-04 / P0 | Keep API secrets server-side, separate by environment; never expose secrets in browser, source code, logs or public previews. |
| ORD-01 / P0 | Assigned farmer sees verified paid orders and updates authorized fulfillment states. Buyer can track own order. Manual/demo delivery only. |
| ORD-02 / P0 | Unpaid buyer checkout cancellation releases stock once; paid cancellation requests go through approved review process, never silently delete a paid order. |
| ORD-03 / P1 | Eligible buyer submits return/refund case; admin records decision and resolves. Any provider-supported test refund reconciles to the correct amount; other simulated refunds marked as such. |
| ORD-04 / P1 | Provide test order receipt and reference; farmer earnings show fictional held/eligible/released/ refunded amounts distinctly, never actual payout/withdrawal or bank detail collection. |
| ORD-05 / P0 | Farmer uploads at least one order-linked shipment photo before recording shipped. Buyer uploads at least one receipt photo before confirming received. Both images private and authorized, validated server-side with actor, stage and timestamp. Buyer acceptance distinct from receipt; problem report freezes release and routes to admin. |

### Messaging, notifications and reviews — M07

| ID / Priority | Requirement and acceptance criteria |
|---|---|
| COM-01 / P1 | Buyer/farmer can start conversation from shop or order context. Only authorized participants can read/write; messages validated and safe to render. |
| COM-02 / P1 | Conversation lists, unread counts and messages update via authorized realtime subscriptions or documented fallback; failed send has retry and no silent duplication. |
| COM-03 / P1 | In-app notifications for approval, verification, order status and messages. Own notifications can be read/marked read; no cross-user leakage. |
| REV-01 / P1 | Buyer may rate/review a completed purchased item, one review per eligible order item with permitted edit. Ratings 1–5; moderation determines visibility. |

### Admin, analytics and reporting — M04/M08

| ID / Priority | Requirement and acceptance criteria |
|---|---|
| ADM-01 / P0 | Admin reviews farmer verification and product submissions, approves/rejects with reason, and views authorized operational records. Buyer/farmer cannot exercise admin mutations. |
| ADM-02 / P1 | Admin manages users and reviews/flags, monitors orders/payment and reviews return/refund cases. Material destructive/payment-affecting actions require explicit confirmation and audit. |
| ADM-03 / P1 | Audit event records actor, action, entity, time and safe metadata. Ordinary users cannot edit/delete audit history; no passwords, credentials or raw identity documents logged. |
| ANA-01 / P1 | Farmer sees own completed sales, quantities, revenue and top products by date; accounting reconciles, refund adjustments consistent, no-data state explicit. |
| ANA-02 / P1 | Admin sees authorized aggregate platform reports with date filters and consistent PHP values; optional safe CSV export, including spreadsheet formula-injection protection. |
| ANA-03 / P1 | Transparent rule-based recommendations from sample/historical data (e.g. repeated demand + low stock suggests restock). Show rule and insufficient-data state; never claim validated optimal planting dates, market prices or predictive accuracy without evidence. |

## 6. Proposed business rules — owner review required

### B01 — Roles and verification
One primary role per account. Admin role cannot be self-assigned. Farmer verification: not_submitted → pending → verified/rejected. Rejected applicants may resubmit. Restrict new selling when verification is revoked without erasing order history.

### B02 — Listing status
| State | Allowed transitions |
|---|---|
| draft | Owner edits or submits |
| pending | Admin approves/rejects; owner withdraws to draft |
| approved | Public while active; owner may archive or submit qualifying changes for review |
| rejected | Owner edits/resubmits |
| archived | Hidden; restore as draft if allowed |

Initial proposal: stock-only edits don't require reapproval; product name, photo, category, description, price or unit changes do. Choose whether to maintain the last approved version while edits await approval or pause listing before implementation.

### B03 — Stock, price and units
- Currency PHP, money stored in centavos. Proposed units: kg, piece, bundle. Fractional quantities allowed only for weight-based units with defined precision; other units require integers.
- Cart is not a reservation. At checkout, server validates prices and stock and atomically reserves inventory.
- Reservations expire with the configured provider test checkout expiry; confirm actual provider configuration before coding. Release once on verified failure/expiry/cancellation.
- On payment success, commit reservation exactly once. If payment arrives after expiry, reconcile/review rather than auto-fulfill an unreserved order.
- Store immutable order snapshots. Returned/perishable goods are not automatically restocked unless a controlled resolution verifies availability.

### B04 — Multi-seller purchases
Parent checkout groups seller-specific orders with one test payment; each seller sees only own share. Total = sum of item totals + explicit delivery charges; no real tax, discounts or fees assumed unless clearly configured in the demo. Buyer approves total before payment. Each order has address/contact snapshot. No actual split settlements, commissions or bank transfers. Partial refunds must reconcile to seller allocation without incorrectly marking entire checkout refunded.

### B05 — Separate state machines

| Domain | Proposed states |
|---|---|
| Payment attempt | pending → succeeded / failed / expired / cancelled; reconciliation_required, partially_refunded, refunded as applicable |
| Simulated per-seller funds | awaiting_payment → held → release_eligible after explicit buyer acceptance and evidence → released through admin; disputed remains held; confirmed refunds reduce remaining allocation |
| Seller fulfillment | awaiting_payment → pending_fulfillment → to_ship → shipped → delivered → completed; cancelled only if eligible |
| Return/refund case | requested → under_review → approved/rejected → resolved; refund_failed/retry if applicable |

Order cannot advance to fulfillment before verified payment. Buyer confirms receipt with photo, then explicitly accepts goods only after both evidence checkpoints. An admin releases the seller allocation only after this acceptance and absent unresolved dispute. No automatic release, including on buyer silence. The allocation ledger simulates a hold; it is not real escrow, custody or payout. Unpaid checkout can be cancelled safely. Paid, unshipped order may request cancellation via admin review; shipped/completed exceptions use return/refund request. Deadlines and exact policy need approval before implementation. Payment success and delivery are separate states.

### B06 — Delivery (deferred design)

Original owner intent: buyer pays delivery; farmer arranges transport; both agree through chat. Recommended later workflow: farmer sends a structured delivery quote in chat (carrier/method, fee, estimate); buyer explicitly approves before checkout; server adds approved fee per seller and snapshots quote/order; changes require buyer agreement. A dispute policy for delivery charges remains to be designed. No actual logistics service or guaranteed dates. Final fee calculation, pickup, delivery quote UX, cancellation and refund allocation are deferred until overall planning is finalized. Any PHP 0 demo fee is a clearly labeled placeholder, not an assumption of free actual delivery. Address is stored at order creation.

### B07 — Demo data and privacy
Use fictional identities, addresses, farm profiles, sample transactions and placeholder verification records. Do not publish real contact information, ID documents, selfies, addresses or credentials seen in source files. Confirm team's permission to publish original logo/design/assets, credit contribution and use authorized photography. Public demo accounts should be isolated/resettable; admin view restricted or read-only, never an unrestricted publicly shared admin password. Xendit TEST exclusively; cash on delivery or custom demo payment not confirmed and must be approved separately if wanted.

## 7. Proposed sitemap and Figma coverage — M01-02

The route structure is a proposal, subject to final architecture and approval. All 23 exported filenames are accounted for. No standalone admin, authentication, or mobile design was included.

| Route | Existing visual reference | Treatment |
|---|---|---|
| / | Homepage.png; Desktop - 2.png | Preserve landing, featured products, about/footer; responsive layout |
| /shop | BUYER'S DASHBOARD PART 2.png | Preserve catalog; dynamic search/filter |
| /shops/[slug] | BUYER'S DASHBOARD PART 3.png | Preserve farm shop |
| /products/[id] | No standalone design | Extend catalog |
| /cart | ADD TO CART.png | Preserve basket |
| /checkout | ADD TO CART-1.png | Preserve layout; adapt Xendit test payment |
| /checkout/result | None | Extend checkout success/failure/pending |
| /account | BUYER'S PROFILE.png | Preserve profile |
| /account/orders and /account/orders/[id] | BUYER'S PROFILE-1.png | Preserve history; extend detail with receiving photo, confirm satisfactory/report problem, held/released status |
| /account/payments | BUYER'S PROFILE 2.png | Preserve style; no stored bank/card data |
| /account/addresses | BUYER'S PROFILE 3.png; BUYER'S PROFILE 5.png | Preserve address UI |
| /account/security | BUYER'S PROFILE 4.png | Preserve supported security settings |
| /messages | MESSAGES.png | Preserve buyer inbox |
| /farmer | seller dashboard.png | Preserve metrics, reports, chart and best-selling items |
| /farmer/profile | seller dashboard 2.png | Preserve profile |
| /farmer/verification | seller dashboard 3.png | Preserve verification; synthetic documents |
| /farmer/earnings | seller dashboard 4.png | Adapt payout information to simulated held, eligible and released earnings, no real payouts |
| /farmer/address | seller dashboard 5.png | Preserve business address |
| /farmer/products | seller dashboard 6.png | Preserve product table |
| /farmer/products/new and /farmer/products/[id]/edit | None | Extend farmer product module |
| /farmer/messages | seller dashboard 7.png | Preserve inbox |
| /farmer/orders and /farmer/orders/[id] | seller dashboard 8.png | Preserve order list; extend detail with shipment evidence and delivery status |
| /farmer/settings | seller dashboard 9.png; seller dashboard 10.png | Preserve security, design actual supported settings for unfinished frame |
| /farmer/analytics | seller dashboard.png chart style | Extend existing report |
| /login, /register, /forgot-password, /reset-password | None | New designs in original landing style; approve |
| /admin, /admin/users, /admin/verifications, /admin/products, /admin/orders, /admin/payments, /admin/fund-releases, /admin/returns, /admin/reviews, /admin/reports, /admin/audit | None | New designs following farmer dashboard/sidebar/table components; approve |
| Notifications, forbidden/not-found, empty/loading/error states | No standalone complete exports | Extend shared brand components |

### Visual design constraints
- Preserve original forest green/mint/white palette, typography, hierarchy, branding, layouts and visual motifs. The screenshots provide approximate visual values; exact font/asset/token specifications still need confirmation.
- Shared reusable components: StoreHeader, ProductCard, DashboardSidebar, MetricCard, DataTable, StatusBadge, CartSummary, MessagePanel, FormField.
- Adapt layouts to phone/tablet while preserving recognizable original visual identity and ensuring accessible navigation, labels and keyboard functionality.
- All missing-page design previews and significant changes require owner approval. Necessary payment, privacy and accessibility adaptations must be documented.
- Avoid embedding entire screenshots as functional UI. Obtain individual authorized logo, photo and font assets; never commit raw exports containing personal information to a public repository.

## 8. Conceptual data architecture — M01-05 follows

| Entities | Relationships and purpose |
|---|---|
| profiles, farmer_profiles, addresses, verification_requests | Auth identity maps to profile and role; own farmer application, private docs and addresses |
| categories, products, product_media, product_approval_requests, inventory_movements | Farmer owns products; moderation records, category and stock movement history |
| carts, cart_items | Buyer-owned cart and lines |
| checkouts, orders, order_items, stock_reservations | Buyer checkout groups seller-specific orders; immutable line snapshots; stock reservations |
| payment_attempts, payment_events, refunds | Checkout may have retries but only intended settlement; event IDs unique; refund links to correct allocation |
| seller_fund_allocations, fund_release_events | Per-order simulated held/eligible/released/refunded amounts, idempotent audited admin release |
| order_evidence, buyer_acceptances | Private photo metadata by actor/order/stage; explicit buyer satisfaction event distinct from receipt |
| conversations, conversation_members, messages, notifications | Scoped messaging and realtime access |
| reviews, return_requests, audit_events | Eligible order items, seller-order cases, actor/action trail |

Exact keys, indexes, constraints, data types, RLS policies and transactional SQL are ERD/data-dictionary deliverables, not finalized here. Multiple payment attempts deliberately improve on a simplistic one-payment-row model.

## 9. Non-functional requirements

| ID | Requirement | Verification |
|---|---|---|
| NFR-01 | Server authorization, Supabase RLS and scoped storage/realtime policies | Cross-role, tenant access and negative authorization tests |
| NFR-02 | HTTPS demo; API secrets environment-specific and server-only | Secret scan, configuration review |
| NFR-03 | Server-calculated money, atomic reservations, idempotent verified payments | Concurrent checkout, replay, forged redirect tests |
| NFR-04 | Responsive, keyboard-accessible interface across 360, 768, 1440 px representative widths | Viewport, keyboard, label and contrast checks |
| NFR-05 | Loading/error/empty/retry states; no silent failures | Simulated failed/slow requests |
| NFR-06 | Paginate lists, optimize product images, avoid unbounded data reads | Baseline performance report with measured conditions, not guaranteed score |
| NFR-07 | Maintainable types/components, migrations, seeds, documented tests | Fresh-clone setup, CI and PR review |
| NFR-08 | Synthetic data only and protected uploads | Dataset and access review |
| NFR-09 | Preview/staging/demo isolation where feasible; free-tier limits acknowledged; rollback plan | Deployment smoke test and maintenance runbook |
| NFR-10 | PHP formatting, Asia/Manila display time, consistent UTC persistence | Formatting and date boundary tests |

## 10. GitHub delivery standards

- Proposed repo: nutriapp-v2. Public repository; original screenshots, raw research and unapproved assets remain private.
- Branches: main (stable portfolio demo), dev (integration), feature/*, bugfix/*, test/*, docs/*, chore/*, hotfix/* as needed. Protect branches where supported; hotfixes merged back to dev.
- Every change starts with a GitHub issue referencing roadmap and PRD IDs, objective, acceptance criteria and expected testing.
- Commit meaningful Conventional Commits; push every feature, fix, test and docs change; open PR to dev (release PR dev → main).
- CI gates: locked dependency install, lint, typecheck, relevant automated tests, production build; add Playwright for core user flows. Preview relevant changes on Vercel and review.
- Definition of Done: acceptance criteria pass, relevant tests pass, no secrets or sensitive data, migrations/docs updated, PR reviewed, CI green, preview checked where applicable, merge verified and checklist updated.

Example backlog issue:
- Title: [M04-03][FARM-02] Implement farmer product creation
- Branch: feature/farmer-product-create
- Acceptance: verified farmer creates valid draft; invalid quantity/price rejected; unauthorized role and other farmers cannot mutate; media policies enforced.
- Commit: feat(products): implement farmer product creation
- PR target: dev; link issue and test evidence.

## 11. Release milestones

| Week | Roadmap milestone |
|---|---|
| 1 | PRD approval, sitemap, business rules, missing-screen design, ERD, backlog |
| 2 | Repository/CI, app foundation, role authentication |
| 3 | Farmer onboarding, moderated catalog |
| 4 | Buyer catalog, cart, orders |
| 5 | Xendit test checkout and fulfillment |
| 6 | Messaging, notifications, reviews |
| 7 | Admin reporting, audit, analytics |
| 8 | Security, accessibility, integration QA |
| 9–10 | Buffer, public demo, documentation, tagged release, portfolio handoff |

MVP follows M01–M06. Final portfolio release follows M07–M10; document and approve any non-critical deferrals. Schedule is an estimate at 3–4 hours per study day, not a commitment.

## 12. Owner approval record and remaining decisions

| ID | Proposal | Why it matters |
|---|---|---|
| D01 | Repository nutriapp-v2, public per owner decision | Keep sensitive screenshots/research outside the public repository |
| D02 | One primary role per account; controlled admin creation | Simpler role enforcement |
| D03 | Multi-seller checkout with grouped seller orders and one test payment; no real payouts | Schema and stock model |
| D04 | Manual delivery coordination, clearly labeled demo fee, no live booking; pickup optional | Order address, pricing and status |
| D05 | Xendit test checkout only first; simulated COD optional after approval | Payment security and scope |
| D06 | B05 admin-reviewed paid cancellation/refunds; confirm refund eligibility/deadline | State transitions and stock |
| D07 | Reapprove substantive product changes; choose pending edits versioning vs pause | Catalog moderation |
| D08 | Confirm permission to publish original assets; isolate demos, restrict admin | Privacy and team credit |
| D09 | Representative CALABARZON produce from capstone scope as initial synthetic catalog | Seed data and categories |
| D10 | Completed sales net of final recorded refunds; explain rule-based insights | Consistent metrics and claims |

**Approval record — 27 December 2026:** The owner approved the proposed PRD and the ten defaults presented for approval: multi-seller checkout, one primary role per account, admin farmer verification, product approval, manual delivery, Xendit test-only payments, admin-reviewed cancellation/refunds, nutriapp-v2 repository (subsequently made public by owner; private source materials excluded), sample-data/rule-based analytics, and preservation/extension of original Figma designs.

**Approved:** D01, D02, D03 and D05; the core manual-delivery rule in D04, administrative review in D06, product approval requirement underlying D07, and historical-data/rule-based analytics approach underlying D10. Farmer verification and the design approval process are also approved.

**Owner-approved change — 27 December 2026:** Funds remain held under admin control until buyer confirms satisfactory goods; farmer must submit shipping photo and buyer must submit receiving photo. This is a simulated, per-seller hold/release in portfolio scope, not live escrow. Admin may not release without explicit buyer acceptance, both evidence checkpoints, and no unresolved dispute. Customer report freezes release; silence does not auto-release. See updated Business Rules for details.

**Owner decisions — 27 December 2026:**
- D04: original plan buyer pays delivery, seller finds delivery through chat. Final fee/pickup/coordination implementation explicitly deferred until overall plan finalized. Structured seller quote in chat is a recommendation only, awaiting approval.
- D06 (referred to as F06): approve admin-reviewed return/refund recommendation and preparation of Privacy Policy and Returns & Refunds Policy. Retain proposed 24-hour demo window and documented exceptions as planning baseline for subsequent policy review; missing/wrong/damaged products eligible under documented rules. Buyer protection hold and mandatory evidence remain. Actual legal/commercial policies are not approved or represented as compliant; draft/review separately before commercial launch.
- D07: approved substantive product edits pause listing until admin reapproval; stock-only updates remain approved.
- D08: defer discussion of design asset permissions/credits and demo access; no external permissions assumed or granted. Do not publicly deploy unauthorized assets or sensitive data.
- D09: use only CALABARZON crops specified in the manuscript Chapter 1 Scope and Delimitations, p. 8: coconut, rice (palay), sugarcane, pineapple, coffee, banana, corn, mango, lanzones, rambutan, eggplant, tomato, squash. Synthetic seed farms, stock and prices; no invented claim about real local suppliers. Additional crops require scope-change approval.
- D10: approve completed sales and final verified refunds accounted by their respective event dates; gross, refund and net reported figures separate; held/release-eligible/released allocations separately labeled; simulated adjustments separate from provider-verified refunds.
- Reservation expiry: approved nominal 15 minutes if supported by actual Xendit test checkout; otherwise align with verified provider expiry and do not release ambiguous reservations without reconciliation.
- Provider-specific state mappings: explicitly finalize during Xendit integration, after inspecting actual official API responses/test events and before enabling corresponding mutations.

**Remaining decisions/dependencies:** D04 and D08 expressly deferred; separate privacy and returns/refunds policy drafts to review, and provider-specific mapping/expiry validation during integration. Public asset rights, demo access, live payment approvals and any commercial custody or delivery capability remain ungranted.

The baseline is approved. Record any revised requirement through the issue/PR workflow once the repository exists.

## 13. Next steps

1. Completed: owner approval of the PRD baseline and recorded approved defaults.
2. Finalize sitemap, navigation and business rules (M01-02/03).
3. Create and approve missing-screen previews in the existing visual style (M01-04).
4. Build ERD, data dictionary, role/RLS matrix and seed data plan (M01-05/06).
5. Create repository and backlog; establish CI/CD (M01-07, M02).
6. Maintain the PRD at docs/PRD.md via GitHub and update ROADMAP.md when milestone acceptance criteria are met.

This approved baseline is not implementation or evidence of launch readiness. Remaining business-rule decisions must be recorded before the related features are implemented.

# NutriApp 2.0 — Development Roadmap & Master Checklist

**Goal:** Build a deployable, employer-ready agricultural marketplace connecting smallholder farmers directly with buyers in the Philippines.

**Version:** 1.8 (public repository baseline) · 27 December 2026  
**Planning basis:** Original FEU Alabang capstone manuscript, NutriApp (2025), and the rebuild decisions agreed in this conversation.  
**Status:** Planning. Public GitHub repository and initial branches created; application, external environments and deployment remain pending.  
**Estimated schedule:** 8–10 weeks at 3–4 hours per study day; allow additional time for unfamiliar tooling and integration issues.

## 1. Agreed scope and decisions

- [x] A01 — Review original capstone requirements.
- [x] A02 — Rebuild from scratch as a responsive web application.
- [x] A03 — Select Next.js, TypeScript, Tailwind CSS and shadcn/ui.
- [x] A04 — Select Supabase (PostgreSQL, Auth, Storage and Realtime).
- [x] A05 — Select Xendit test mode; exclude PayMongo.
- [x] A06 — Select Vercel for initial portfolio hosting.
- [x] A07 — Require GitHub tracking for every feature, fix, test and documentation change.
- [x] A08 — Preserve three original roles: Buyer, Farmer, Admin.
- [x] A09 — Confirm repo name (nutriapp-v2, public per owner decision), design direction, demo scope and PRD baseline. Approved 27 December 2026.
- [ ] A10 — Finalize remaining delivery/pickup rules (deferred), policy wording, asset permissions/demo access (deferred), and provider-specific Xendit state mappings (during integration). Owner accepted the recommended return/refund baseline, listing reapproval, analytics timing, and 15-minute reservation target with safe reconciliation.
- [x] A11 — Confirm simulated admin-held seller allocations, mandatory shipment and receipt photos, separate buyer satisfaction, and admin release only after explicit acceptance and no open dispute. No automatic release or real custody/payout.

**First release:** A non-commercial portfolio demonstration. Use synthetic identities, farm/product details, sample transactions, placeholders for verification documents, and Xendit test credentials only. No real payments, seller payouts, marketplace commissions, or live courier bookings. Native apps, offline support, live logistics and machine-learning forecasts are later options, not release blockers.

## 2. Weeks and milestones

| Week | Milestone | Exit criteria |
|---|---|---|
| 1 | Requirements, GitHub and architecture | Agreed PRD, scope, wireframes, repo/workflow, schema plan |
| 2 | Foundation and authentication | Deployed app shell; all three roles enforce permissions |
| 3 | Farmer onboarding and catalog | Verified demo farmer can submit products; admin approval works |
| 4 | Buyer storefront and ordering | Buyer can browse and place valid orders; inventory remains consistent |
| 5 | Xendit test checkout and fulfillment | Verified payment events and order lifecycle work end-to-end |
| 6 | Messaging, notifications and reviews | Authorized participants can communicate and review eligible purchases |
| 7 | Admin and analytics | Moderation, reports, audit history and sales insights work |
| 8 | Security, accessibility and integration QA | Critical workflows pass; privacy and security checks complete |
| 9–10 | Buffer, release and employer handoff | Stable public demo, README, screenshots, release tag and demo accounts |

Weeks are estimates, not deadlines. Build one vertical slice at a time; track milestones by accepted issues rather than percentage of elapsed time.

## 3. Master implementation checklist

### M01 — Requirements and design (Week 1)
- [x] M01-01 — Write PRD: goals, user roles, core user journeys, exclusions and success criteria. Baseline approved 27 December 2026.
- [x] M01-02 — Finalize buyer, farmer and admin navigation and page inventory. Sitemap approved 27 December 2026; all 23 Figma references recorded.
- [ ] M01-03 — Define verification, product approval, inventory, order, payment, cancellation and return rules. Core baseline approved; remaining dependencies in A10 stay open and must be settled before their affected implementation.
- [ ] M01-04 — Preserve 23 exported original desktop Figma screens; design and approve missing screens in the same design language, and adapt for tablet/mobile without unnecessary redesign.
  - [x] M01-04a — Authentication design preview (login, registration, recovery, reset, email confirmation); owner approved.
  - [x] M01-04b — Buyer product detail, order detail, receipt evidence, issue/return form and payment result; owner approved.
  - [x] M01-04c — Farmer add/edit products, order fulfillment and shipment evidence, earnings and analytics; owner approved.
  - [x] M01-04d — Admin suite, verification, moderation, order/payment oversight, release queue and disputes; owner approved.
  - [x] M01-04e — Supporting-page design preview (draft Privacy, Terms, Returns & Refunds and Buyer Protection policies; help/contact; notifications; system states; responsive concepts) owner approved. Final policy wording and actual responsive QA remain separate.
  - [ ] M01-04f — Confirm responsive treatments during implementation: all original 23 screens, new flows, 360/390/768/1024/1440 px, keyboard and touch; browser rendering remains unverified. Actual viewport QA also tracked under M09.
- [x] M01-05 — ERD, data dictionary, RLS/role matrix, state/transaction architecture and migration order approved as logical design on 27 December 2026; no actual database or SQL migration executed.
- [x] M01-06 — Seed plan approved: exact 13 manuscript crops, five provinces, fictional sellers, PHP centavos, kg/piece/bundle and critical test fixtures; data not yet seeded.
- [ ] M01-07 — Local backlog manifest and issue acceptance criteria prepared; publishing to actual GitHub issues and milestones awaits authenticated repository access.

**Done when:** MVP scope and data relationships are agreed, and each core user journey has a testable acceptance criterion.

### M02 — Repository, environments and CI/CD (Weeks 1–2)
- [ ] M02-01 — Create GitHub repository (proposed name: nutriapp-v2) and GitHub Project.
- [ ] M02-02 — Establish main and dev branches; configure PR protections where available.
- [ ] M02-03 — Initialize app with Next.js, TypeScript, Tailwind, shadcn/ui and lint tooling; commit lockfile.
- [ ] M02-04 — Add README, AGENTS.md, CONTRIBUTING.md, .gitignore, .env.example, issue/PR templates.
- [ ] M02-05 — Set up Supabase local/development workflow, migrations, synthetic seed data and separated staging/demo data as available.
- [ ] M02-06 — Configure GitHub Actions for dependency install, lint, type check, tests and build; add Playwright when routes exist.
- [ ] M02-07 — Connect Vercel to GitHub; configure preview, staging and production/demo environment variables.
- [ ] M02-08 — Verify first preview deployment and check that private credentials are never client-exposed.

**Done when:** A clean checkout builds and tests; a PR triggers CI and a preview can be opened.

### M03 — Authentication and authorization (Week 2)
- [ ] M03-01 — Implement account registration, login, logout and password recovery.
- [ ] M03-02 — Create profiles and buyer/farmer role selection; provision admin accounts server-side only.
- [ ] M03-03 — Create dashboard layouts, navigation and role-specific route guards.
- [ ] M03-04 — Implement database row-level security (RLS), server-side authorization and storage access policies.
- [ ] M03-05 — Add profile editing and error/loading/empty states.
- [ ] M03-06 — Test self-service role escalation, cross-account access and protected pages.

**Done when:** Role-based access is enforced in both the API/database and UI, and access-denial tests pass.

### M04 — Farmer onboarding and product management (Week 3)
- [ ] M04-01 — Implement farmer profile, location, shop details and demo verification.
- [ ] M04-02 — Build admin verification review with approve/reject and rationale.
- [ ] M04-03 — Implement product CRUD, category, unit, price, stock, photo and description.
- [ ] M04-04 — Build product submission/approval workflow; publish only approved listings.
- [ ] M04-05 — Validate file uploads, restrict verification documents and check ownership.
- [ ] M04-06 — Test product permissions, status transitions and input validation.

**Done when:** A demo farmer can submit a listing, and an admin can approve it for browsing without leaking private documents.

### M05 — Buyer marketplace, cart and orders (Week 4)
- [ ] M05-01 — Build home, storefront, category browsing, filters and search.
- [ ] M05-02 — Build product details, farmer shop pages and available stock display.
- [ ] M05-03 — Implement persistent cart, quantity updates and removal.
- [ ] M05-04 — Build checkout with delivery/contact information and transparent totals.
- [ ] M05-05 — Design parent checkout with seller-specific orders, line-item price snapshots and inventory reservations.
- [ ] M05-06 — Implement order records and stock changes using server-side validation and atomic operations.
- [ ] M05-07 — Test invalid quantities, stale prices, mixed sellers, duplicate requests and concurrent purchases.

**Done when:** A buyer can checkout approved products, with correct totals calculated on the server and stock protected against overselling.

### M06 — Xendit payments and fulfillment (Week 5)
- [ ] M06-01 — Register/configure Xendit test environment and keep API credentials server-side.
- [ ] M06-02 — Implement a provider-independent payment service and hosted test checkout.
- [ ] M06-03 — Implement authenticated provider webhooks, verification and idempotent event processing.
- [ ] M06-04 — Reconcile pending, successful, failed, expired and duplicate payment events against order amounts and currency.
- [ ] M06-05 — Handle inventory reservation expiry/cancellation and payment race conditions safely.
- [ ] M06-06 — Implement farmer order management, manual delivery status and buyer order history.
- [ ] M06-07 — Implement cancellation and demo return/refund request workflow; distinguish demo actions from provider-supported test refunds.
- [ ] M06-08 — Test success, failure, expiration, duplicate webhooks, unauthorized status updates and amount mismatch.
- [ ] M06-09 — Implement private farmer shipment evidence and buyer receipt evidence; receipt is separate from explicit buyer satisfaction. Block acceptance without both evidence records or while disputed.
- [ ] M06-10 — Implement per-seller simulated held allocation ledger with explicit acceptance and release eligibility; no auto release. Test isolation across sellers, silence, disputes and duplicate release attempts.

**Done when:** A complete purchase can be demonstrated using test money, and a forged client redirect cannot mark an order as paid. No card data is collected or stored by NutriApp. Seller balances are informational demo records, not live payouts.

### M07 — Messaging, notifications and reviews (Week 6)
- [ ] M07-01 — Create buyer/farmer conversations with restricted participant access.
- [ ] M07-02 — Add realtime messages, unread counts and message validation.
- [ ] M07-03 — Add in-app notifications for messages, verification, approvals and order updates.
- [ ] M07-04 — Implement ratings/reviews limited to eligible completed purchases.
- [ ] M07-05 — Test message privacy, notification ownership and duplicate/ineligible reviews.

**Done when:** Users cannot read unrelated conversations or review products they have not purchased.

### M08 — Admin, analytics and reporting (Week 7)
- [ ] M08-01 — Build admin summary dashboard, user management and moderation.
- [ ] M08-02 — Build order/payment monitoring and return/refund review. Include restricted evidence review, authorized simulated seller allocation release queue, dispute freeze and audit trail.
- [ ] M08-03 — Add audit events with actor, action, entity, timestamp and safe metadata.
- [ ] M08-04 — Build farmer analytics: completed sales, volume, top products and trends by date.
- [ ] M08-05 — Build clearly labeled rule-based recommendations from seeded/historical data; show insufficient-data state and avoid unsupported predictions.
- [ ] M08-06 — Build admin reports with filters and safe CSV export if time permits.
- [ ] M08-07 — Verify analytics totals, date/time filtering, tenant isolation and audit records.

**Done when:** Dashboard totals reconcile to stored transactions, and users see only authorized data.

### M09 — Security, accessibility and quality assurance (Week 8)
- [ ] M09-01 — Review authorization, RLS, uploads, secrets, rate limits and payment event handling.
- [ ] M09-02 — Test full buyer → payment → farmer fulfillment → review flow.
- [ ] M09-03 — Test farmer registration → verification → listing → admin approval flow.
- [ ] M09-04 — Validate mobile/tablet/desktop layout, keyboard navigation, contrast and form errors.
- [ ] M09-05 — Test slow connections, failed requests, missing records and loading states.
- [ ] M09-06 — Review performance and optimize product images and database queries.
- [ ] M09-07 — Review dependency vulnerabilities, privacy and demo reset/cleanup.
- [ ] M09-08 — Resolve release-blocking defects; record non-critical known limitations as GitHub issues.

**Done when:** Critical automated tests pass, no known release-blocking security/functional defects remain, and demo accounts cannot access real or private participant data.

### M10 — Deployment and portfolio handoff (Weeks 9–10)
- [ ] M10-01 — Prepare stable demo seed data and secure, resettable demo account workflow; avoid public unrestricted admin access.
- [ ] M10-02 — Verify Vercel production/demo environment, HTTPS, auth redirects and Xendit test webhooks.
- [ ] M10-03 — Confirm Supabase project is active, quotas and hosting restrictions are understood.
- [ ] M10-04 — Create release PR dev → main, confirm CI, tag v1.0.0 and write release notes.
- [ ] M10-05 — Run public URL smoke tests on a signed-out browser and mobile viewport.
- [ ] M10-06 — Finish GitHub README: screenshots, live demo URL, install steps, stack, architecture, test instructions, limitations and credits.
- [ ] M10-07 — Prepare short demo walkthrough, resume bullets and technical interview talking points.
- [ ] M10-08 — Record rollback procedure, known issues and a maintenance checklist; recheck before sharing with employers.

**Done when:** Employer can access a working non-commercial demo, understand its limitations, and inspect a documented GitHub development history.

## 4. GitHub workflow — required for every change

1. Create an issue with a roadmap ID (e.g. M04-03), description and acceptance criteria.
2. Branch from updated dev: feature/..., bugfix/..., test/..., docs/..., chore/..., hotfix/... (urgent production fix).
3. Implement code and relevant tests together; commit meaningful Conventional Commits.
4. Run lint, typecheck, relevant tests and production build locally.
5. Push to GitHub and open a PR against dev; link the issue and include testing evidence, screenshots where relevant, and any known limitations.
6. Verify CI and a Vercel preview when relevant. Review changes and fix failed checks.
7. Merge to dev when accepted. Close the issue only after acceptance criteria pass.
8. Promote stable batches to main through a release PR; monitor the deployment and smoke test. Hotfixes targeting main must also be merged back into dev.

**Definition of Done:** Issue linked; acceptance criteria met; relevant tests added/updated and pass; no secrets or sensitive personal data; documentation/migrations updated if affected; PR reviewed; CI green; preview checked where applicable; merge verified. No unrelated changes bundled into a PR.

### Example GitHub issue
- **Title:** [M03-01] Implement buyer registration
- **Branch:** feature/buyer-registration
- **Acceptance:** Valid signup creates buyer profile; invalid input receives actionable feedback; buyer cannot self-assign admin; no secret in browser; registration integration tests pass.
- **Commit:** feat(auth): implement buyer registration
- **PR:** Link issue, record local checks, include preview result and limitations.

## 5. Release gates and deferred enhancements

**MVP gate:** M01–M06 completed; role protection, approved listings, orders and test payment verified.  
**Portfolio release gate:** M07–M10 completed (or explicit, documented deferrals with working core flows).

**Future enhancements (not required now):**
- [ ] Native mobile or PWA install/offline capability.
- [ ] Real logistics API and tracking.
- [ ] Verified market data integrations and data-backed crop forecasts.
- [ ] Live payments, farmer onboarding, settlement and payout infrastructure only after business/provider/legal readiness.
- [ ] More detailed accessibility/local language support and performance optimization.

## 6. Next actions

PRD and sitemap baseline approved; core business rules and all five design preview batches approved. Responsive acceptance testing remains open at implementation. Design approval is not final policy/commercial compliance approval. ERD, database/RLS architecture and seed plan approved. Local repository starter, issue backlog and draft CI prepared; Public repository and branches created. Issue publication, starter PR, and live CI require verification. Keep deferred rules open until their affected implementation. Publish and verify the issue backlog and review the starter PR. Keep this checklist as docs/ROADMAP.md in the repository; check items off through PRs, not merely when code is drafted.

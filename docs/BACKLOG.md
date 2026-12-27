# NutriApp 2.0 — GitHub Issue Backlog

**Status:** 78 local issue records, 69 open, 9 approved planning. No live GitHub issues created.

Priority reflects MVP dependencies, not delivery dates. Each issue must be verified in the intended repository before publication. Use labels and milestones; avoid creating duplicates. Approved planning entries are historical records, not proof that implementation is complete.

## M01

### [M01-01] Write PRD: goals, user roles, core user journeys, exclusions and success criteria. Baseline approved 2...
**approved-planning** · P0 · documentation

Write PRD: goals, user roles, core user journeys, exclusions and success criteria. Baseline approved 27 December 2026.

Acceptance criteria:
- [x] Owner-approved PRD includes goals, roles, exclusions, critical acceptance criteria.
- [x] Approval recorded in planning documents; implementation/QA is separate.

### [M01-02] Finalize buyer, farmer and admin navigation and page inventory. Sitemap approved 27 December 2026
**approved-planning** · P0 · documentation

Finalize buyer, farmer and admin navigation and page inventory. Sitemap approved 27 December 2026; all 23 Figma references recorded.

Acceptance criteria:
- [x] All 23 Figma export references and access-level routes inventoried.
- [x] Approval recorded in planning documents; implementation/QA is separate.

### [M01-03] Define verification, product approval, inventory, order, payment, cancellation and return rules. Core...
**open** · P0 · documentation

Define verification, product approval, inventory, order, payment, cancellation and return rules. Core baseline approved; remaining dependencies in A10 stay open and must be settled before their affected implementation.

Acceptance criteria:
- [ ] Record agreed delivery/pickup, final policy/privacy details and provider state decisions before affected features.
- [ ] Keep unsettled D04/D08 and post-release refund restrictions explicitly blocked; do not assume free delivery or live payouts.

### [M01-04] Preserve 23 exported original desktop Figma screens
**open** · P0 · documentation

Preserve 23 exported original desktop Figma screens; design and approve missing screens in the same design language, and adapt for tablet/mobile without unnecessary redesign.

Acceptance criteria:
- [ ] Preserve all mapped original screen visual references and approved new screen concepts.
- [ ] Implement and review responsive layouts; no unapproved asset publication or major redesign.

### [M01-04a] Authentication design preview (login, registration, recovery, reset, email confirmation)
**approved-planning** · P0 · documentation

Authentication design preview (login, registration, recovery, reset, email confirmation); owner approved.

Acceptance criteria:
- [x] Approved authentication, registration, recovery, reset and email confirmation concepts.
- [x] Approval recorded in planning documents; implementation/QA is separate.

### [M01-04b] Buyer product detail, order detail, receipt evidence, issue/return form and payment result
**approved-planning** · P0 · documentation

Buyer product detail, order detail, receipt evidence, issue/return form and payment result; owner approved.

Acceptance criteria:
- [x] Approved buyer product/order, evidence, issue and payment-result concepts.
- [x] Approval recorded in planning documents; implementation/QA is separate.

### [M01-04c] Farmer add/edit products, order fulfillment and shipment evidence, earnings and analytics
**approved-planning** · P0 · documentation

Farmer add/edit products, order fulfillment and shipment evidence, earnings and analytics; owner approved.

Acceptance criteria:
- [x] Approved farmer product, order, evidence, earnings and analytics concepts.
- [x] Approval recorded in planning documents; implementation/QA is separate.

### [M01-04d] Admin suite, verification, moderation, order/payment oversight, release queue and disputes
**approved-planning** · P0 · documentation

Admin suite, verification, moderation, order/payment oversight, release queue and disputes; owner approved.

Acceptance criteria:
- [x] Approved admin moderation, release and dispute concepts.
- [x] Approval recorded in planning documents; implementation/QA is separate.

### [M01-04e] Supporting-page design preview (draft Privacy, Terms, Returns & Refunds and Buyer Protection policies
**approved-planning** · P0 · documentation

Supporting-page design preview (draft Privacy, Terms, Returns & Refunds and Buyer Protection policies; help/contact; notifications; system states; responsive concepts) owner approved. Final policy wording and actual responsive QA remain separate.

Acceptance criteria:
- [x] Approved supporting policy/help/notification/system and responsive concepts; final wording and QA remain separate.
- [x] Approval recorded in planning documents; implementation/QA is separate.

### [M01-04f] Confirm responsive treatments during implementation: all original 23 screens, new flows, 360/390/768/1...
**open** · P0 · documentation

Confirm responsive treatments during implementation: all original 23 screens, new flows, 360/390/768/1024/1440 px, keyboard and touch; browser rendering remains unverified. Actual viewport QA also tracked under M09.

Acceptance criteria:
- [ ] Verify original and new flows at 360, 390, 768, 1024 and 1440 px.
- [ ] Keyboard/touch, table overflow and photo/dialog usability pass; document screenshots and defects.

### [M01-05] ERD, data dictionary, RLS/role matrix, state/transaction architecture and migration order approved as...
**approved-planning** · P0 · documentation

ERD, data dictionary, RLS/role matrix, state/transaction architecture and migration order approved as logical design on 27 December 2026; no actual database or SQL migration executed.

Acceptance criteria:
- [x] Approval of ERD and logical data dictionary, role matrix and transactional safeguards.
- [x] Approval recorded in planning documents; implementation/QA is separate.

### [M01-06] Seed plan approved: exact 13 manuscript crops, five provinces, fictional sellers, PHP centavos, kg/pie...
**approved-planning** · P0 · documentation

Seed plan approved: exact 13 manuscript crops, five provinces, fictional sellers, PHP centavos, kg/piece/bundle and critical test fixtures; data not yet seeded.

Acceptance criteria:
- [x] Approval of 13 crop seed plan, five provinces and synthetic test fixtures.
- [x] Approval recorded in planning documents; implementation/QA is separate.

### [M01-07] Local backlog manifest and issue acceptance criteria prepared
**open** · P0 · documentation

Local backlog manifest and issue acceptance criteria prepared; publishing to actual GitHub issues and milestones awaits authenticated repository access.

Acceptance criteria:
- [ ] Every roadmap ID has a unique issue or explicit planning record with acceptance criteria and milestone.
- [ ] Publish to verified public GitHub repo without duplicate IDs; project status matches open/completed work.

## M02

### [M02-01] Create GitHub repository (proposed name: nutriapp-v2) and GitHub Project
**open** · P0 · infrastructure

Create GitHub repository (proposed name: nutriapp-v2) and GitHub Project.

Acceptance criteria:
- [ ] Verified public nutriapp-v2 repository owned by intended GitHub account; Issues enabled.
- [ ] Create project board with Backlog, Ready, In progress, In review and Done; record repo link.

### [M02-02] Establish main and dev branches
**open** · P0 · infrastructure

Establish main and dev branches; configure PR protections where available.

Acceptance criteria:
- [ ] main and dev exist; PR targets dev and stable release targets main.
- [ ] Configure protected branch/ruleset controls where available; if unavailable, document manual PR/CI discipline.

### [M02-03] Initialize app with Next.js, TypeScript, Tailwind, shadcn/ui and lint tooling
**open** · P0 · infrastructure

Initialize app with Next.js, TypeScript, Tailwind, shadcn/ui and lint tooling; commit lockfile.

Acceptance criteria:
- [ ] Fresh Next.js TypeScript app with Tailwind and shadcn/ui foundation, npm lockfile and Node pin.
- [ ] Fresh clone installs with npm ci and supports lint, typecheck, test, build scripts.

### [M02-04] Add README, AGENTS.md, CONTRIBUTING.md, .gitignore, .env.example, issue/PR templates
**open** · P0 · documentation

Add README, AGENTS.md, CONTRIBUTING.md, .gitignore, .env.example, issue/PR templates.

Acceptance criteria:
- [ ] README, AGENTS, contributing, .env.example, .gitignore and issue/PR templates present.
- [ ] No credentials or original private raw assets committed; owner reviews docs PR.

### [M02-05] Set up Supabase local/development workflow, migrations, synthetic seed data and separated staging/demo...
**open** · P0 · infrastructure

Set up Supabase local/development workflow, migrations, synthetic seed data and separated staging/demo data as available.

Acceptance criteria:
- [ ] Isolated dev Supabase configuration and versioned migration/seed directory.
- [ ] Fresh local migration and synthetic seeds reproducible; RLS default-deny verified, no production reset.

### [M02-06] Configure GitHub Actions for dependency install, lint, type check, tests and build
**open** · P0 · infrastructure

Configure GitHub Actions for dependency install, lint, type check, tests and build; add Playwright when routes exist.

Acceptance criteria:
- [ ] CI triggers on PRs and dev/main pushes; npm ci, lint, typecheck, test and build pass for an app.
- [ ] Failed check blocks acceptance; Playwright and database integration checks added when routes/migrations exist.

### [M02-07] Connect Vercel to GitHub
**open** · P0 · infrastructure

Connect Vercel to GitHub; configure preview, staging and production/demo environment variables.

Acceptance criteria:
- [ ] Vercel connected to intended GitHub repo; main stable and PR previews separated.
- [ ] Environment settings verified; only safe public client values exposed, no production payment credentials.

### [M02-08] Verify first preview deployment and check that private credentials are never client-exposed
**open** · P0 · infrastructure

Verify first preview deployment and check that private credentials are never client-exposed.

Acceptance criteria:
- [ ] First preview deployment URL opens and smoke check succeeds.
- [ ] Record commit and CI status; inspect client bundle/config for accidentally exposed secrets.

## M03

### [M03-01] Implement account registration, login, logout and password recovery
**open** · P0 · enhancement

Implement account registration, login, logout and password recovery.

Acceptance criteria:
- [ ] Buyer/farmer register, sign in, sign out and recover password with clear errors.
- [ ] Email verification/recovery redirect validated; no session or password leakage.

### [M03-02] Create profiles and buyer/farmer role selection
**open** · P0 · enhancement

Create profiles and buyer/farmer role selection; provision admin accounts server-side only.

Acceptance criteria:
- [ ] Profiles generated for valid non-admin registration, role stored server-side.
- [ ] Admin provisioned separately; client payload or metadata cannot assign admin.

### [M03-03] Create dashboard layouts, navigation and role-specific route guards
**open** · P0 · enhancement

Create dashboard layouts, navigation and role-specific route guards.

Acceptance criteria:
- [ ] Role-specific navigation and protected route redirects match approved designs.
- [ ] Direct unauthorized URL/API access denies even when hiding UI is bypassed.

### [M03-04] Implement database row-level security (RLS), server-side authorization and storage access policies
**open** · P0 · enhancement

Implement database row-level security (RLS), server-side authorization and storage access policies.

Acceptance criteria:
- [ ] RLS policies enforce per-role ownership and restricted storage access.
- [ ] Direct REST/RPC/storage negative tests deny cross-account data and privileged writes.

### [M03-05] Add profile editing and error/loading/empty states
**open** · P0 · enhancement

Add profile editing and error/loading/empty states.

Acceptance criteria:
- [ ] Valid own profile edits persist; invalid fields show actionable errors.
- [ ] Loading, empty and error states render and role/state fields cannot be edited.

### [M03-06] Test self-service role escalation, cross-account access and protected pages
**open** · P0 · test

Test self-service role escalation, cross-account access and protected pages.

Acceptance criteria:
- [ ] Automated role escalation and unrelated-user direct resource requests fail.
- [ ] Valid own resources still work; unauthorized route and session expiration tests pass.

## M04

### [M04-01] Implement farmer profile, location, shop details and demo verification
**open** · P0 · enhancement

Implement farmer profile, location, shop details and demo verification.

Acceptance criteria:
- [ ] Synthetic farmer profile with CALABARZON province and verification submission.
- [ ] Unverified/revoked farmer excluded from public listings and new reservations.

### [M04-02] Build admin verification review with approve/reject and rationale
**open** · P0 · enhancement

Build admin verification review with approve/reject and rationale.

Acceptance criteria:
- [ ] Admin can review pending synthetic verification and approve/reject with reason.
- [ ] Only authorized admin mutates state; audited transitions and farmer status update.

### [M04-03] Implement product CRUD, category, unit, price, stock, photo and description
**open** · P0 · enhancement

Implement product CRUD, category, unit, price, stock, photo and description.

Acceptance criteria:
- [ ] Verified farmer CRUD only own products with 13 crop taxonomy, units, prices, inventory and media.
- [ ] Invalid price/quantity/unit/media and cross-owner update blocked.

### [M04-04] Build product submission/approval workflow
**open** · P0 · enhancement

Build product submission/approval workflow; publish only approved listings.

Acceptance criteria:
- [ ] Only approved listings from verified active farmers are public; draft/pending/rejected hidden.
- [ ] Substantive edits pause publication and require reapproval; stock-only retains approval; no stale approval.

### [M04-05] Validate file uploads, restrict verification documents and check ownership
**open** · P0 · enhancement

Validate file uploads, restrict verification documents and check ownership.

Acceptance criteria:
- [ ] Validate allowed images, size and ownership; private verification uploads never public.
- [ ] Public media access only approved version; unauthorized reads and overwrite attempts denied.

### [M04-06] Test product permissions, status transitions and input validation
**open** · P0 · test

Test product permissions, status transitions and input validation.

Acceptance criteria:
- [ ] Test owner/nonowner and unverified actions, stale approval and hidden product behavior.
- [ ] Invalid inventory, quantity, price and media inputs fail without inconsistent state.

## M05

### [M05-01] Build home, storefront, category browsing, filters and search
**open** · P0 · enhancement

Build home, storefront, category browsing, filters and search.

Acceptance criteria:
- [ ] Original storefront layout with approved products, search, filters and safe public fields.
- [ ] Pending/revoked/suspended items never show; mobile and empty state tested.

### [M05-02] Build product details, farmer shop pages and available stock display
**open** · P0 · enhancement

Build product details, farmer shop pages and available stock display.

Acceptance criteria:
- [ ] Product and farmer storefront details show correct unit price, available stock, fictional seller.
- [ ] Unavailable items cannot add invalid quantity; hidden listings not directly accessible.

### [M05-03] Implement persistent cart, quantity updates and removal
**open** · P0 · enhancement

Implement persistent cart, quantity updates and removal.

Acceptance criteria:
- [ ] Buyer cart persists scope, quantity changes and removal; no inventory reserve while cart only.
- [ ] Server validates approved product, real current unit and buyer ownership; stale changes visible.

### [M05-04] Build checkout with delivery/contact information and transparent totals
**open** · P0 · enhancement

Build checkout with delivery/contact information and transparent totals.

Acceptance criteria:
- [ ] Require resolved delivery policy/fee snapshot and explicit confirmation; show item and delivery totals separately.
- [ ] Server recalculates money; no hidden fees or checkout with unknown fee.

### [M05-05] Design parent checkout with seller-specific orders, line-item price snapshots and inventory reservations
**open** · P0 · enhancement

Design parent checkout with seller-specific orders, line-item price snapshots and inventory reservations.

Acceptance criteria:
- [ ] One buyer checkout groups seller-specific orders with immutable price/qty/name/address snapshots.
- [ ] One reservation per item; idempotent checkout, whole-cart transaction rollback if any line fails.

### [M05-06] Implement order records and stock changes using server-side validation and atomic operations
**open** · P0 · enhancement

Implement order records and stock changes using server-side validation and atomic operations.

Acceptance criteria:
- [ ] Inventory row locks enforce on_hand >= reserved >= 0; reserve, release and consume exactly once.
- [ ] No partial checkout or unsafe client-authoritative total/quantity; existing snapshots unaffected by listing edits.

### [M05-07] Test invalid quantities, stale prices, mixed sellers, duplicate requests and concurrent purchases
**open** · P0 · test

Test invalid quantities, stale prices, mixed sellers, duplicate requests and concurrent purchases.

Acceptance criteria:
- [ ] Concurrent checkout and mixed seller tests prove no oversell or partial reserve.
- [ ] Stale price, invalid unit, duplicate request and failure rollback assertions pass.

## M06

### [M06-01] Register/configure Xendit test environment and keep API credentials server-side
**open** · P0 · enhancement

Register/configure Xendit test environment and keep API credentials server-side.

Acceptance criteria:
- [ ] Configure TEST-only provider credentials server-side, no PayMongo or live credentials.
- [ ] Verify actual provider docs/sandbox expiry, auth, event IDs, statuses and refund support; document mapping.

### [M06-02] Implement a provider-independent payment service and hosted test checkout
**open** · P0 · enhancement

Implement a provider-independent payment service and hosted test checkout.

Acceptance criteria:
- [ ] Server creates intended hosted test attempt and stores reference/expected amount/currency.
- [ ] Duplicate attempts reconciled; client redirect never marks paid.

### [M06-03] Implement authenticated provider webhooks, verification and idempotent event processing
**open** · P0 · enhancement

Implement authenticated provider webhooks, verification and idempotent event processing.

Acceptance criteria:
- [ ] Authenticated provider event is verified, matched and deduplicated transactionally.
- [ ] Forged/mismatched events rejected or quarantined; no raw sensitive payload logs.

### [M06-04] Reconcile pending, successful, failed, expired and duplicate payment events against order amounts and...
**open** · P0 · enhancement

Reconcile pending, successful, failed, expired and duplicate payment events against order amounts and currency.

Acceptance criteria:
- [ ] Pending/success/failure/expiry mappings tested against actual test behavior.
- [ ] Verified success cannot regress due to stale events; unknown/late/mismatched results flagged, settled once.

### [M06-05] Handle inventory reservation expiry/cancellation and payment race conditions safely
**open** · P0 · enhancement

Handle inventory reservation expiry/cancellation and payment race conditions safely.

Acceptance criteria:
- [ ] Nominal 15-minute reservation only if provider supports; otherwise actual expiry used.
- [ ] Ambiguous state keeps reservation until reconciled; late paid after release cannot blindly fulfill.

### [M06-06] Implement farmer order management, manual delivery status and buyer order history
**open** · P0 · enhancement

Implement farmer order management, manual delivery status and buyer order history.

Acceptance criteria:
- [ ] Verified paid seller orders show assigned farmer fulfillment and buyer history.
- [ ] Allowed transition and owner checks enforced; no live courier guarantee.

### [M06-07] Implement cancellation and demo return/refund request workflow
**open** · P0 · enhancement

Implement cancellation and demo return/refund request workflow; distinguish demo actions from provider-supported test refunds.

Acceptance criteria:
- [ ] Paid cancellation or return case freezes relevant allocation, reviewed reason and scoped refund.
- [ ] Pending/failed not counted as successful; provider test vs internal simulation distinct; no excess refund/restock.

### [M06-08] Test success, failure, expiration, duplicate webhooks, unauthorized status updates and amount mismatch
**open** · P0 · test

Test success, failure, expiration, duplicate webhooks, unauthorized status updates and amount mismatch.

Acceptance criteria:
- [ ] Success/failed/expired, duplicate callback, forgery and amount/currency mismatch test cases pass.
- [ ] Unauthorized recovery and late event race cannot create duplicate stock consumption or order fulfillment.

### [M06-09] Implement private farmer shipment evidence and buyer receipt evidence
**open** · P0 · enhancement

Implement private farmer shipment evidence and buyer receipt evidence; receipt is separate from explicit buyer satisfaction. Block acceptance without both evidence records or while disputed.

Acceptance criteria:
- [ ] Farmer shipment photo required before shipped; buyer receipt photo required before delivered.
- [ ] Private order-scoped access; receipt distinct from satisfaction; missing photo or open case blocks acceptance.

### [M06-10] Implement per-seller simulated held allocation ledger with explicit acceptance and release eligibility
**open** · P0 · enhancement

Implement per-seller simulated held allocation ledger with explicit acceptance and release eligibility; no auto release. Test isolation across sellers, silence, disputes and duplicate release attempts.

Acceptance criteria:
- [ ] One simulated allocation per verified seller order; explicit buyer satisfaction, both photos and no dispute required.
- [ ] Admin-only release idempotent, no timer release, case freeze and multi-seller isolation tested; no payout transfer.

## M07

### [M07-01] Create buyer/farmer conversations with restricted participant access
**open** · P1 · enhancement

Create buyer/farmer conversations with restricted participant access.

Acceptance criteria:
- [ ] Buyer/farmer conversation created with canonical authorized participants and optional matching order context.
- [ ] Unrelated user cannot read membership or create context on another order.

### [M07-02] Add realtime messages, unread counts and message validation
**open** · P1 · enhancement

Add realtime messages, unread counts and message validation.

Acceptance criteria:
- [ ] Messages use scoped realtime and safe text rendering; unread counts and unique send key.
- [ ] Nonmember subscribe/read/send and author spoofing blocked; retry does not duplicate.

### [M07-03] Add in-app notifications for messages, verification, approvals and order updates
**open** · P1 · enhancement

Add in-app notifications for messages, verification, approvals and order updates.

Acceptance criteria:
- [ ] Recipients receive role-specific deduplicated notifications for supported events.
- [ ] Only owner can read/mark read; target route access revalidated; safe summaries.

### [M07-04] Implement ratings/reviews limited to eligible completed purchases
**open** · P1 · enhancement

Implement ratings/reviews limited to eligible completed purchases.

Acceptance criteria:
- [ ] Only buyer with completed eligible order item can submit one rating 1-5 and safe review text.
- [ ] Other users and open-case/ineligible items denied; moderated review not self-unhidden.

### [M07-05] Test message privacy, notification ownership and duplicate/ineligible reviews
**open** · P1 · test

Test message privacy, notification ownership and duplicate/ineligible reviews.

Acceptance criteria:
- [ ] Tests deny unrelated conversations, subscriptions, notifications and review mutations.
- [ ] Duplicate message/review protections and correct recipient read state validated.

## M08

### [M08-01] Build admin summary dashboard, user management and moderation
**open** · P1 · enhancement

Build admin summary dashboard, user management and moderation.

Acceptance criteria:
- [ ] Admin dashboard pending verification/listings/cases and user states correctly scoped.
- [ ] Authorized moderation reason and audit; unauthorized actor denied, no public admin password.

### [M08-02] Build order/payment monitoring and return/refund review. Include restricted evidence review, authorize...
**open** · P0 · enhancement

Build order/payment monitoring and return/refund review. Include restricted evidence review, authorized simulated seller allocation release queue, dispute freeze and audit trail.

Acceptance criteria:
- [ ] Admin sees order/payment state, restricted proof, case review and seller allocation queue.
- [ ] Release requires all gates; open case or prior release blocked, refund outcomes distinct, audit available.

### [M08-03] Add audit events with actor, action, entity, timestamp and safe metadata
**open** · P0 · enhancement

Add audit events with actor, action, entity, timestamp and safe metadata.

Acceptance criteria:
- [ ] Append-only events include actor, action, entity, time, reason and safe correlation metadata.
- [ ] Unauthorized edits, raw secrets or private document content not allowed.

### [M08-04] Build farmer analytics: completed sales, volume, top products and trends by date
**open** · P1 · enhancement

Build farmer analytics: completed sales, volume, top products and trends by date.

Acceptance criteria:
- [ ] Farmer sees only own completed sales, quantity by unit and top products/date filter.
- [ ] Gross by completion date, verified refunds by refund date; simulated balances separate.

### [M08-05] Build clearly labeled rule-based recommendations from seeded/historical data
**open** · P1 · enhancement

Build clearly labeled rule-based recommendations from seeded/historical data; show insufficient-data state and avoid unsupported predictions.

Acceptance criteria:
- [ ] Restock suggestion derived from documented low stock and demand inputs.
- [ ] Insufficient data state shown; no fabricated forecast or market claim.

### [M08-06] Build admin reports with filters and safe CSV export if time permits
**open** · P1 · enhancement

Build admin reports with filters and safe CSV export if time permits.

Acceptance criteria:
- [ ] Admin report uses authorized date-filtered aggregates and PHT boundaries.
- [ ] Export if implemented escapes spreadsheet formulas and excludes sensitive fields.

### [M08-07] Verify analytics totals, date/time filtering, tenant isolation and audit records
**open** · P1 · test

Verify analytics totals, date/time filtering, tenant isolation and audit records.

Acceptance criteria:
- [ ] Verify totals and time boundaries with seeded completed and refund events.
- [ ] Disputed amount counted once; no cross-seller data; audit correlation validated.

## M09

### [M09-01] Review authorization, RLS, uploads, secrets, rate limits and payment event handling
**open** · P0 · test

Review authorization, RLS, uploads, secrets, rate limits and payment event handling.

Acceptance criteria:
- [ ] Review role guards/RLS, file validation, API secrets, rate limiting and webhook controls.
- [ ] Critical findings fixed and regression tests attached; no exposed secrets.

### [M09-02] Test full buyer → payment → farmer fulfillment → review flow
**open** · P0 · test

Test full buyer → payment → farmer fulfillment → review flow.

Acceptance criteria:
- [ ] Full buyer test checkout → farmer shipment → buyer receipt/acceptance → admin release passes.
- [ ] Failure and dispute negative cases recorded; seller B remains held independently.

### [M09-03] Test farmer registration → verification → listing → admin approval flow
**open** · P0 · test

Test farmer registration → verification → listing → admin approval flow.

Acceptance criteria:
- [ ] Farmer signup → verification → listing → admin approval → public discovery passes.
- [ ] Rejected/modified listing hidden; unverified path denied.

### [M09-04] Validate mobile/tablet/desktop layout, keyboard navigation, contrast and form errors
**open** · P0 · test

Validate mobile/tablet/desktop layout, keyboard navigation, contrast and form errors.

Acceptance criteria:
- [ ] Test 360/390/768/1024/1440 px, keyboard navigation, contrast, form labels/errors.
- [ ] No unintended clipping or horizontal page overflow; record screenshot evidence and fix defects.

### [M09-05] Test slow connections, failed requests, missing records and loading states
**open** · P1 · test

Test slow connections, failed requests, missing records and loading states.

Acceptance criteria:
- [ ] Simulate slow/failed requests, absent records and expired session.
- [ ] Loading/empty/retry/error states are honest and safe; retries no duplicate order/payment.

### [M09-06] Review performance and optimize product images and database queries
**open** · P1 · test

Review performance and optimize product images and database queries.

Acceptance criteria:
- [ ] Measure key page performance and query behavior with synthetic dataset.
- [ ] Optimize authorized images and paginate/index data; record measured baselines.

### [M09-07] Review dependency vulnerabilities, privacy and demo reset/cleanup
**open** · P0 · test

Review dependency vulnerabilities, privacy and demo reset/cleanup.

Acceptance criteria:
- [ ] Review dependency advisories, privacy policy decisions, asset rights and synthetic demo reset.
- [ ] No release-blocking vulnerabilities, real PII or unrestricted demo admin; documented safe reset.

### [M09-08] Resolve release-blocking defects
**open** · P0 · test

Resolve release-blocking defects; record non-critical known limitations as GitHub issues.

Acceptance criteria:
- [ ] Resolve critical/release blocking defects and rerun relevant tests.
- [ ] Non-critical limitations opened as issues; release decision explicit and no false pass claim.

## M10

### [M10-01] Prepare stable demo seed data and secure, resettable demo account workflow
**open** · P0 · infrastructure

Prepare stable demo seed data and secure, resettable demo account workflow; avoid public unrestricted admin access.

Acceptance criteria:
- [ ] Synthetic seed and demo access isolated/resettable with least privilege.
- [ ] No unrestricted public admin access or real personal data; asset/credit permissions resolved.

### [M10-02] Verify Vercel production/demo environment, HTTPS, auth redirects and Xendit test webhooks
**open** · P0 · infrastructure

Verify Vercel production/demo environment, HTTPS, auth redirects and Xendit test webhooks.

Acceptance criteria:
- [ ] Stable Vercel demo HTTPS, auth redirects and test-only webhook route verified.
- [ ] Environment separation and secrets checked; no real payment or custody paths.

### [M10-03] Confirm Supabase project is active, quotas and hosting restrictions are understood
**open** · P1 · infrastructure

Confirm Supabase project is active, quotas and hosting restrictions are understood.

Acceptance criteria:
- [ ] Verify Supabase demo availability and relevant usage limits at release time.
- [ ] Document limits, recovery and health checks without implying guaranteed uptime.

### [M10-04] Create release PR dev → main, confirm CI, tag v1.0.0 and write release notes
**open** · P0 · infrastructure

Create release PR dev → main, confirm CI, tag v1.0.0 and write release notes.

Acceptance criteria:
- [ ] Release PR dev→main accepted with green CI and verified merge.
- [ ] Tag v1.0.0 and release notes accurately reflect implemented features and caveats.

### [M10-05] Run public URL smoke tests on a signed-out browser and mobile viewport
**open** · P0 · test

Run public URL smoke tests on a signed-out browser and mobile viewport.

Acceptance criteria:
- [ ] Public demo URL loads signed out and on representative mobile viewport.
- [ ] Safe synthetic flows and links pass smoke test; no private documents published.

### [M10-06] Finish GitHub README: screenshots, live demo URL, install steps, stack, architecture, test instruction...
**open** · P1 · documentation

Finish GitHub README: screenshots, live demo URL, install steps, stack, architecture, test instructions, limitations and credits.

Acceptance criteria:
- [ ] README includes measured/verified demo link, setup, stack, architecture, tests, limitations and authorized credits.
- [ ] Screenshots synthetic and permission approved; no unsupported claims.

### [M10-07] Prepare short demo walkthrough, resume bullets and technical interview talking points
**open** · P1 · documentation

Prepare short demo walkthrough, resume bullets and technical interview talking points.

Acceptance criteria:
- [ ] Prepare employer walkthrough, concise resume achievements and interview talking points derived from implemented work.
- [ ] Demonstrate real verified feature/tests without claiming live payments.

### [M10-08] Record rollback procedure, known issues and a maintenance checklist
**open** · P1 · documentation

Record rollback procedure, known issues and a maintenance checklist; recheck before sharing with employers.

Acceptance criteria:
- [ ] Document rollback and maintenance checklist, known limitations and recheck schedule.
- [ ] Verify stable deployment and access before employer sharing; unresolved risks visible.

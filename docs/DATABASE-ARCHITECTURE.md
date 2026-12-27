# NutriApp 2.0 — Database Architecture, ERD & Security Plan

**Version:** 1.0 · 27 December 2026  
**Milestone:** M01-05 / M01-06 · Approved logical technical design  
**Stack:** Next.js + TypeScript; Supabase PostgreSQL, Auth, Storage and Realtime; Xendit TEST; Vercel.  
**Basis:** Approved PRD v1.2, business rules v0.3, all five approved design preview batches; original capstone scope (13 CALABARZON crop types).

**Boundary:** This is a logical design and migration backlog, not an installed database or executed SQL. Provider API/event mapping must be verified against current official Xendit documentation and sandbox during integration. There is no real money custody, escrow, transfer, withdrawal, seller payout or commercial delivery service. Design approval is not live-policy approval.

## 1. Architecture

- Browser uses approved responsive UI and authenticated requests. It must not trust UI controls, client roles, totals, order status, provider redirects, file metadata or supplied IDs.
- Next.js server verifies session, role, ownership, request and idempotency. PostgreSQL enforces constraints, RLS, scoped transactions and audit records. Supabase Auth owns credentials; app profile does not store passwords.
- Public read interface returns only explicitly allowed listing/shop fields. Private user/customer/verification, payments, event payloads, evidence and audit stay restricted.
- Server-only payment adapter creates hosted Xendit TEST requests and verifies inbound events. Provider secrets, privileged DB access and webhook authentication stay outside the browser. No card/bank credentials are stored in the application.
- Supabase Storage contains product media and private verification/evidence objects. PostgreSQL stores references and access metadata, not images. Realtime only on authorized conversation/notification scopes.

## 2. ERD — identity, catalog and stock

Notation: crow's-foot diagrams are logical relationships; composite constraints and storage boundaries appear below. Each app table has UUID PK unless described otherwise; foreign keys use typed UUID references. The diagrams below provide the logical implementation map.

```mermaid
erDiagram
  AUTH_USERS ||--|| PROFILES : identity
  PROFILES ||--o| FARMER_PROFILES : farmer
  PROFILES ||--o{ ADDRESSES : owns
  PROFILES ||--o{ POLICY_ACCEPTANCES : registers
  POLICY_VERSIONS ||--o{ POLICY_ACCEPTANCES : document
  FARMER_PROFILES ||--o{ VERIFICATION_REQUESTS : applies
  VERIFICATION_REQUESTS ||--o{ VERIFICATION_FILES : includes
  FARMER_PROFILES ||--o{ PRODUCTS : owns
  CATEGORIES ||--o{ CROP_TYPES : groups
  CROP_TYPES ||--o{ PRODUCTS : classifies
  PRODUCTS ||--o{ PRODUCT_MEDIA : displays
  PRODUCTS ||--o{ PRODUCT_APPROVAL_REQUESTS : reviewed
  PRODUCTS ||--|| INVENTORY : stock
  PRODUCTS ||--o{ INVENTORY_MOVEMENTS : tracks
  PROFILES ||--o| CARTS : buyer
  CARTS ||--o{ CART_ITEMS : contains
  PRODUCTS ||--o{ CART_ITEMS : selected
```

## 3. ERD — checkout, payments, fulfillment, release and cases

```mermaid
erDiagram
  PROFILES ||--o{ CHECKOUTS : buyer
  CHECKOUTS ||--|{ ORDERS : groups
  FARMER_PROFILES ||--o{ ORDERS : seller
  ORDERS ||--|{ ORDER_ITEMS : contains
  PRODUCTS ||--o{ ORDER_ITEMS : snapshot_source
  ORDER_ITEMS ||--o| STOCK_RESERVATIONS : reserves
  CHECKOUTS ||--o{ PAYMENT_ATTEMPTS : attempts
  PAYMENT_ATTEMPTS ||--o{ PAYMENT_EVENTS : verified_events
  CHECKOUTS ||--o{ PAYMENT_RECONCILIATIONS : flags
  ORDERS ||--o{ ORDER_STATUS_EVENTS : records
  ORDERS ||--o{ ORDER_EVIDENCE : shipment_or_receipt
  ORDERS ||--o{ BUYER_ACCEPTANCES : acceptance_history
  ORDERS ||--o| SELLER_FUND_ALLOCATIONS : simulated
  SELLER_FUND_ALLOCATIONS ||--o{ FUND_ALLOCATION_EVENTS : ledger
  SELLER_FUND_ALLOCATIONS ||--o| FUND_RELEASE_EVENTS : authorized_once
  ORDERS ||--o{ RETURN_REQUESTS : cases
  RETURN_REQUESTS ||--o{ RETURN_EVIDENCE : optional
  RETURN_REQUESTS ||--o{ REFUNDS : reviewed
  REFUNDS ||--|{ REFUND_ITEMS : allocation
  ORDER_ITEMS ||--o{ REFUND_ITEMS : scope
  REFUNDS ||--o{ REFUND_ATTEMPTS : execution
  PAYMENT_ATTEMPTS ||--o{ REFUND_ATTEMPTS : provider_test
```

One checkout groups one or more seller orders (one per farmer). A payment attempt belongs to the parent checkout. A valid settlement creates one **simulated** allocation per seller order exactly once, after valid reservation consumption. The checkout's accepted payment attempt is canonical, unique; later conflicting results are flagged for reconciliation, never silently made fulfillment-ready.

## 4. ERD — messaging, notifications and audit

```mermaid
erDiagram
  PROFILES ||--o{ CONVERSATION_MEMBERS : participant
  CONVERSATIONS ||--|{ CONVERSATION_MEMBERS : two_members
  FARMER_PROFILES ||--o{ CONVERSATIONS : seller
  ORDERS o|--o{ CONVERSATIONS : optionally_contextual
  CONVERSATIONS ||--o{ MESSAGES : contains
  PROFILES ||--o{ MESSAGES : sender
  PROFILES ||--o{ NOTIFICATIONS : recipient
  ORDER_ITEMS ||--o| REVIEWS : eligible_review
  PROFILES ||--o{ REVIEWS : buyer
  PROFILES o|--o{ AUDIT_EVENTS : actor
```

Reports are scoped database query functions/views over completed orders, item snapshots, verified test refunds and simulated allocation records. No duplicate mutable totals in report tables.

## 5. Data dictionary

### 5.1 Common field conventions

| Field/type | Convention |
|---|---|
| IDs | UUID primary keys and FKs; non-guessable IDs are not authorization. Display codes (order number) unique; separate from internal identifiers. |
| Time | timestamptz in UTC; Asia/Manila on UI and report boundaries; server-assigned transition times. |
| Currency | PHP only initially; integer bigint centavos, non-negative; purchase price > 0; no floating point money. |
| Quantity | numeric(14,3), exact decimals; positive line quantities, nonnegative stock; kg up to 3 decimal places; piece/bundle whole quantities. No conversion. |
| Strings | Enforce lengths, trimmed content, no executable markup; free text escaped on render. |
| Status | Explicit check constraints/enums and allowed-transition commands; not arbitrary client UPDATE. |
| Idempotency | Unique scoped command/request keys, provider references, events; store result for retries. |
| Record history | created_at, updated_at where mutable; append-only events timestamped; no hard delete of financial/order/approval audit histories through app. |
| Deletion/privacy | Retention, redaction, subject requests, account deletion rules and backup lifecycle still to be approved; avoid copying personal data into logs. Use synthetic data only. |

### 5.2 Identity and policy

| Table | Key fields (PK implicit unless noted) | Constraints, visibility and intent |
|---|---|---|
| auth.users (managed) | id | Auth manages credentials and identity. Do not query passwords or duplicate them. |
| profiles | id PK/FK auth.users; role enum buyer/farmer/admin; display_name; account_state; created_at | One role initially; non-admin self-registration only; privileged role/state fields server-controlled; private profile separate from public shop. |
| farmer_profiles | id PK/FK profiles; shop_name; slug; province_code; public_description; verification_state; active; created_at | FK role farmer enforced by command/trigger; unique slug; public projection only while active and verified. No public private contacts/address. |
| addresses | profile_id FK; recipient_name; contact; address fields; province_code; default flag | Own read/write only, conditional one default per owner; copy permitted delivery fields into order snapshot only at checkout. |
| policy_versions | document_key; version; immutable_content_ref; body_hash; published_at; state | Unique document/version, immutable published content; draft versions not enforceable. Final policy language and required acknowledgement list pending. |
| policy_acceptances | profile_id FK; policy_version_id FK; accepted_at; kind | Unique profile/version/kind; acceptance vs acknowledgement distinguished. Register records only approved/published policy versions. |
| verification_requests | farmer_id FK; state; submitted_at; reviewer_id FK nullable; decided_at; reason | At most one pending per farmer; decisions audit; revoke requires reason. Historical application retained. |
| verification_files | verification_request_id FK; object_key; uploaded_by FK; content_type; byte_size; created_at | Private synthetic files only; unique object key, validated object metadata, never public URLs. |

### 5.3 Catalog, inventory and carts

| Table | Key fields | Constraints, visibility and intent |
|---|---|---|
| categories | slug; name; active | Stable taxonomy; category names proposed in seed plan. |
| crop_types | category_id FK; slug; name; active | Exactly the 13 allowed types for MVP; admin migration seeds reference records. |
| products | farmer_id FK; crop_type_id FK; name; description; unit; price_centavos; approval_state; version_no; archived_at | Unit and price checks; verified active farmer and approved listing for public projection. Version increments on substantive changes. Farmer owner cannot self-approve. |
| product_media | product_id FK; object_key; media_state; sort_order; revision | Private draft object until approved; public delivery only authorized current approved media; media revision drives reapproval. |
| product_approval_requests | product_id FK; submitted_version; state; submitted_at; reviewer_id FK; reason; decided_at | At most one pending request/product; approval compares current submitted version; old request cannot publish newer content. |
| inventory | product_id PK/FK; on_hand numeric; reserved numeric; updated_at | on_hand >= reserved >= 0; available = on_hand - reserved; enforce quantity precision by unit. Lock row for reserve/consume/release/change. |
| inventory_movements | product_id FK; order_item_id FK nullable; delta_on_hand; delta_reserved; reason; command_key; actor_id FK nullable; created_at | Append-only; unique command/source per movement; no arbitrary client deltas. Initial stock, reserve, consume, release, restock, manual adjustment. |
| carts | buyer_id FK unique | One active cart per buyer; cart does not reserve stock. |
| cart_items | cart_id FK; product_id FK; quantity; displayed_version (optional) | Unique cart/product; qty > 0; current catalog validated on checkout. |

Location province codes: Cavite, Laguna, Batangas, Rizal, Quezon. Use fixed code lookup/check for catalog location; private address municipality/local delivery rules to finalize. Location follows shop profile unless explicitly modeled; changing public product location is treated as substantive review until clarified.

### 5.4 Orders and reservations

| Table | Key fields | Constraints, visibility and intent |
|---|---|---|
| checkouts | buyer_id FK; client_key; currency; subtotal_centavos; delivery_centavos; total_centavos; state; settled_payment_attempt_id nullable FK; created_at | Unique buyer/client_key; canonical settled attempt must belong to this checkout; total = sum seller totals; state derived from settlement and orders, reconciliation flag explicit. Prevent unresolved duplicate active checkout for same command. |
| orders | checkout_id FK; farmer_id FK; order_code; fulfillment_state; item_subtotal_centavos; delivery_centavos; total_centavos; address_snapshot; delivery_snapshot; first_completed_at nullable | Unique checkout/farmer and order code; buyer derived via checkout; immutable amounts/limited address snapshot; no new reservations for suspended sellers; scope farmer read to own order only. |
| order_items | order_id FK; product_id FK; name_snapshot; crop_snapshot; unit_snapshot; price_centavos; quantity numeric; line_total_centavos; product_version | Quantity/unit/price immutable; line total half-up rounding; snapshot separate from display listing. Verify product's farmer equals order farmer at creation. |
| stock_reservations | order_item_id FK unique; quantity; state active/consumed/released; target_expiry_at; resolved_at; reason | One reservation per item, target not proof of terminal provider state. Quantity tied to immutable order item; exactly-once consumption/release. |
| order_status_events | order_id FK; from_state; to_state; actor_id FK nullable; action; command_key; created_at | Append-only, unique order/action/command; server transactions enforce state transition. |
| order_evidence | order_id FK; stage shipment/receipt; uploader_id FK; object_key; content_type; byte_size; validation_state; created_at; appended_correction_of nullable FK | Private order-specific; uploader and stage enforced; verified valid media only counts for status/acceptance; corrections append, never overwrite accepted evidence. Proposed 1–5 photos/checkpoint, JPEG/PNG/WebP, max 5 MB each. |
| buyer_acceptances | order_id FK; buyer_id FK; accepted_at; supporting_receipt_event_id FK; superseded_at nullable; command_key | Explicit buyer-only event; at most one current acceptance; receipt separate. On new dispute before release, suspend eligibility; proposed require explicit reconfirmation after resolution, preserving original completion date for analytics. |

Delivery snapshot includes exact accepted fee/method only once final policy is approved. Do not mark unknown fees as free or permit checkout with unknown total. Optional delivery-quote table and chat approval interface are intentionally deferred; reserve schema extension point, not final fee/pickup rule.

### 5.5 Payment attempts, provider events, simulated ledger and refunds

| Table | Key fields | Constraints, visibility and intent |
|---|---|---|
| payment_attempts | checkout_id FK; attempt_no; provider; provider_reference nullable; merchant_reference; expected_amount_centavos; currency; normalized_state; provider_expires_at; verified_at; provider_state_raw safe-code | Unique checkout/attempt_no and provider/merchant_reference; unique non-null provider reference; partial unique active attempt (pending or reconciliation_required); one canonical settlement per checkout, and no new attempt after canonical settlement. Payment states: pending, reconciliation_required, succeeded, failed, expired, cancelled, partially_refunded, refunded. |
| payment_events | payment_attempt_id FK nullable; provider; provider_event_ref; received_at; verified_at; event_type_safe; amount_centavos nullable; currency nullable; processing_state; payload_digest; failure_code | Unique authenticated event dedupe key determined during integration. Unknown/mismatched events quarantined; only restricted minimal event metadata retained; no raw sensitive payload logs. |
| payment_reconciliations | checkout_id FK nullable; payment_attempt_id FK nullable; event_id FK nullable; reason_code; status; resolution; reviewer_id FK nullable; timestamps | Unknown, late, mismatch, duplicate-success and ambiguous provider results flagged; only explicit audited resolution, never blind stock reallocation. |
| seller_fund_allocations | order_id FK unique; settled_payment_attempt_id FK; original_centavos; released_centavos; verified_refund_centavos; demo_adjustment_centavos; created_at; state cache (optional) | Created only for verified paid, valid seller order; one per order. Remaining = original - released - verified refunds - demo adjustments >= 0. Dispute flag and eligibility derived from linked cases/evidence/acceptance; stored state if used must be transactionally synchronized. |
| fund_allocation_events | allocation_id FK; event_type; amount_centavos nullable; source_ref; command_key; actor_id FK nullable; created_at | Immutable history of held, case freeze, eligible, refund adjustment, release. Unique source/action key; no double counting. |
| fund_release_events | allocation_id FK unique; admin_id FK; amount_centavos; reason; command_key unique; accepted_event_id FK; released_at | One terminal simulated release per allocation for remaining positive amount; no real payout. Verify current eligible state inside same transaction, actor cannot substitute buyer acceptance. |
| return_requests | order_id FK; requested_by FK; kind non_delivery/cancellation/return_refund; reason; requested_centavos nullable; state requested/under_review/approved/rejected/resolved; reviewer_id FK; review_reason; timestamps | Buyer owns order; active case gate includes requested, under_review, approved awaiting outcome. One active case/order proposed; policy window and exception reason enforced once finalized. |
| return_evidence | return_request_id FK; uploader_id FK; object_key; mime; byte_size; created_at | Private evidence scope via case; optional where available. Non-delivery does not require receipt photo. |
| refunds | return_request_id FK; allocation_id FK; requested_centavos; approved_centavos; state; reviewed_by FK; review_reason; created_at | Reviewed refund operation; constrain scope to same order, amount <= remaining refundable amount, approved amount immutable once attempt starts. One active operation per case to avoid competing refunds. |
| refund_items | refund_id FK; order_item_id FK; amount_centavos; quantity nullable | Sum item amounts = approved refund; no line exceeds remaining refundable amount across all verified/demo adjustments; delivery fee refunds deferred until fee policy finalized. |
| refund_attempts | refund_id FK; payment_attempt_id FK nullable; mode test_provider/demo_only; provider_ref nullable; command_key; normalized_state pending/succeeded/failed; resolved_at; audit_reason | Provider-ref uniqueness when available; one successful resolution per refund; pending/failed not treated as paid; demo outcome separate from provider-confirmed amounts. |

**Accounting invariant:** for each verified parent checkout that has been successfully reconciled and consumed its valid reservations, the sum of original allocations equals the verified settlement amount; for a verified provider success with invalid or released reservations, record the observed payment and reconciliation exception without creating allocation until explicitly resolved; fees only included when approved. Original allocations do not change. Total provider-verified refund attempts across sellers are bounded by settled amount, and per-order verified refunds + demo adjustments + releases never exceed its initial allocation. Demo adjustment is an internal simulation, not a provider refund; provider settlement totals and analytics exclude it. Resolve post-release cases separately before implementing them; MVP does not allow a refund to create negative balances or reverse a recorded simulated release silently.

### 5.6 Messaging, reviews, notifications and audit

| Table | Key fields | Constraints, visibility and intent |
|---|---|---|
| conversations | buyer_id FK; farmer_id FK; order_context_id FK nullable; created_at | Unique canonical buyer/farmer pair + context (null-safe), scoped context must belong to both. Conversation created through authorized command. |
| conversation_members | conversation_id FK + profile_id FK composite PK; last_read_at | Exactly intended buyer and farmer; no arbitrary participant insertion; members derived at creation and restricted. |
| messages | conversation_id FK; sender_id FK; client_key; body; created_at | Unique sender/conversation/client_key; plain text length and rate limit; sender must be member. |
| notifications | recipient_id FK; kind; safe_summary; target_type; target_id; dedupe_key; read_at; created_at | Unique recipient/dedupe_key; system creates, recipient marks read; authorized target opened through normal route guard. |
| reviews | order_item_id FK unique; buyer_id FK; rating smallint; comment; visibility; moderated_by FK nullable; reason | Rating 1–5; completed eligible owned item, no blocking case; buyer may edit own text/rating but cannot unhide moderated review. Public exposes eligible visible review, safe alias only. |
| audit_events | actor_id FK nullable; actor_kind; action; entity_type; entity_id; correlation_key; safe_metadata; reason; created_at | Append-only, admin/restricted query; no secrets, raw documents or payment data. Distinguish provider/system from human actors. |

## 6. RLS and authorization matrix

R = read; W = permitted scoped write through dedicated action; S = server/system-only mutation; — = no access. "Own" means query and mutations scope the authenticated identity, not client-supplied role/owner id. Every public API and storage permission must be tested; RLS should default deny.

| Resource | Guest | Buyer | Farmer | Authorized admin | System |
|---|---|---|---|---|---|
| Approved safe catalog/shop projections | R | R | R | R | S |
| Profile & addresses | — | Own R/W | Own R/W | Restricted moderation reads; audited state actions | S |
| Farmer verification & private files | — | — | Own R/W submission | R/W review, reason | S |
| Product drafts/media/approval | — | — | Own R/W if verified | R/W moderation | S |
| Inventory/movements | public available projection | public available projection | Own R; W controlled stock adjustment | R audited | S reserve/consume/release |
| Cart/cart items | — | Own R/W | — | — | S |
| Checkouts, payment summaries | — | Own checkout R/W request only | Own authorized order summary only | R monitoring | S settlement |
| Orders/order items | — | Own R; receipt/accept/case request | Assigned seller R; fulfillment commands | R restricted; audited resolution only | S |
| Shipment/receipt evidence | — | Own order R; receipt W only | Assigned order R; shipment W only | R authorized case/release | S validation |
| Buyer acceptance | — | Own explicit W/R | Assigned R only | R only (no override) | S validated event |
| Allocation and release events | — | Own order safe R | Own allocation R | R/W release only eligible | S accounting |
| Return/refund cases | — | Own R/W request | Assigned R; permitted response if enabled | R/W review and refund decision | S verified outcome |
| Conversation/messages | — | Member R/W | Member R/W | No blanket reading; narrowly authorized case review only if later approved | S create/notify |
| Notifications | — | Own R; mark read | Own R; mark read | Own R; mark read | S create |
| Public reviews | Visible R | Own eligible W and visible R | Visible R | Moderation R/W | S |
| Audit/provider events | — | — | — | Restricted R, no edit | S append |
| Reports | — | — | Own aggregates R | Platform aggregates R | S query |
| Policy versions | Published R | Published R / own acknowledgement | Published R / own acknowledgement | Reviewed publication via controlled action | S |

Implementation strategy:
- Read current role and account state from server-trusted profile mapping, never user-editable metadata. Admin credentials provisioned separately. Restrict columns; normal profile update cannot change role, verification or account state. Use restricted public projection/read RPC with explicit safe field allowlist; enable RLS on private base tables. Verify current Supabase view/security and role behavior before deployment.
- RLS policies by operation, with both existing-row and new-row checks where appropriate; direct write revoked on protected tables. Use narrow server transactions/functions for critical mutations with explicit role/ownership/transition assertions. If privileged SQL functions are necessary, restrict execute grants, fix search path, use schema-qualified names and avoid unrestricted arguments.
- Service credentials are server-only, never expose direct privileged client; isolate provider worker and admin operations, validate actor on server even if privileged credential bypasses RLS. Test direct REST, RPC, Storage, Realtime and guessed IDs.
- Do not grant public read of checkout/addresses, verification artifacts, evidence, wallet/ledger, raw payment events, account emails or audit reasons. Role membership and suspended state control new operations; existing paid-order access for revoked farmers is narrowly preserved as required for safe resolution.
- Private media buckets: verification, order evidence, return evidence, product draft. Product public asset publication only for approved catalog versions; choose signed/controlled media delivery so revocation can prevent new access (avoid publicly readable draft paths). Object keys generated server-side using UUIDs; enforce metadata, ownership and short-lived signed URLs. Validate actual image decoding/type, size, and strip EXIF. Never accept arbitrary URLs or allow silent overwrites.
- Realtime publication/channel scope must honor participant or notification ownership; deny unrestricted channel subscriptions and test revoked sessions.

## 7. State architecture and atomic commands

### 7.1 Checkout and stock
1. Buyer submits cart confirmation with idempotency key. Server derives buyer from auth and prices/units from approved products. Validate all sellers, fee rules (until D04 resolved do not enable actual checkout), stock and snapshots.
2. Transaction locks inventory rows in stable product-ID order; reject stale price/version/quantity, insufficient available stock or invalid seller. Insert parent, per-seller orders, line snapshots, active reservations and movement events atomically. Idempotent retry returns same checkout.
3. Create one active provider test attempt separately after committed DB reservation; persist request correlation and reconcile ambiguous external request outcomes before retry. Never hold DB lock across provider HTTP call.
4. Accept authenticated provider event only if expected reference, currency, amount, test mode and state match. In one transaction lock checkout, attempt and reservation rows, dedupe event, record canonical payment, consume reserved and on-hand quantities exactly once, then move orders to pending_fulfillment and create one held allocation per order. If reservation no longer valid or mismatch, record payment/reconciliation exception; no fulfillment/allocation until explicitly resolved.
5. Reservation target 15 minutes subject to actual provider expiry. At local timeout reconcile first; only terminal safe provider state releases reserved quantity. Late success after release enters exception, never blindly fulfill. Failed/expired event cannot reverse prior accepted success.

### 7.2 Fulfillment and acceptance
- awaiting_payment → pending_fulfillment (verified paid and inventory committed) → to_ship (farmer prepares) → shipped (private farmer photo verified and recorded) → delivered (buyer submits valid receipt photo and confirms physical receipt) → completed (buyer explicitly accepts satisfactory products).
- Paid unshipped cancellation requires approved case/full resolved refund outcome as applicable; open case freezes incompatible shipping, acceptance and release. Buyer cannot accept on arrival alone. Farmer and admin cannot accept for buyer. No automatic acceptance or release.
- completed represents explicit buyer satisfaction, not financial release; preserve first_completed_at for gross sales. Case after acceptance but before release freezes allocation. **Proposal for confirmation:** supersede current acceptance when a case opens, request renewed buyer satisfaction after case closure; do not double-count completion in reports.

### 7.3 Release algorithm (single seller order, transactional)
- Require admin role + active account + deliberate confirmation + reason + scoped idempotency key.
- Lock order, allocation and related active case state in consistent order. All case-open, acceptance, refund and release commands must share the same order/allocation lock discipline.
- Verify canonical paid settlement, allocation original amount, both valid evidence checkpoints, delivered/completed order, current explicit buyer acceptance from owner, no unresolved case, no pending refund operation/reconciliation issue, remaining positive and no release event.
- Insert unique release event and append allocation/audit history; update released amount atomically (remaining amount only). On repeated same key return existing result; different duplicate blocked by unique allocation release constraint.
- Do not authorize by parent checkout status or elapsed time. No admin override for missing photo or acceptance. Admin cannot transfer real funds.

### 7.4 Refunds and cases
- Buyer opens eligible order-scoped issue; case freeze and eligibility update in same transaction. Report non-delivery without receipt evidence; received items require receipt checkpoint. Admin reviews within recommended demo policy, exceptions reasoned; final wording pending.
- Approval creates refund operation with item-level amounts and approved total, not a confirmed outcome. Reserve refundable amount against pending requests; lock same order/allocation as release. Verify provider refund identity/amount and success before updating verified totals; retry safely, pending failure stays unresolved. A demo-only adjustment has explicit mode and is never provider-confirmed.
- Resolve case only after appropriate confirmed test outcome or labeled demo outcome; rejected case closes without money adjustment, but release still requires remaining valid buyer acceptance. Do not automatically restock returns; controlled restock event only after safe resale decision.
- Post-release refunds, delivery fee refunds, and real-money policies remain out of MVP until decisions finalized.

## 8. Indexes and migration order

| Migration group (proposed filenames) | Scope / indexes |
|---|---|
| 0001_identity_catalog | profiles, farmer profiles, addresses, policy tables, crop references, verification; unique slug, owner/address, pending application. |
| 0002_products_inventory | products, approval/media, inventory and initial movements; farmer/approval, crop/state, pending product approval, object key. |
| 0003_cart_checkout | carts/items, checkout/order/items/reservations; buyer/client key, checkout/farmer, order code, order/line, reservation state/expiry. |
| 0004_payment_ledger | attempts/events/reconciliation and allocation base; provider refs and dedupe keys; partial unique one active attempt. Add canonical settled-attempt FK after both tables exist. |
| 0005_fulfillment_cases | evidence/status/acceptances, return cases and refund tables/attempts, release events and ledger events; order/stage, active case/acceptance uniqueness, event source/command. |
| 0006_communication_reporting | conversations/members/messages/notifications/reviews/audit; conversation+time, recipient+read+time, order item unique, audit entity+time, completion/refund date/seller indexes. |
| 0007_rls_storage_commands | operation-specific RLS/grants, storage policies, verified action transactions, public projections and report queries; default deny before exposing any table. |

Implementation note: enable RLS/revoke client grants in the same migration that creates a table (not only final migration); final migration adds tested narrow policies. Actual migrations should be small, dependency-ordered, reversible where feasible; verify lint, fresh seed and upgrade in CI. Protect deployment environment variables and isolate local/staging/demo Supabase projects wherever feasible.

## 9. Seed plan (M01-06)

Only the 13 manuscript crops. Example synthetic labels and prices for developer testing, not market quotes or actual farmer offers. Initial products are verified/approved demo records, with additional separate draft/pending/rejected fixtures for tests. Most example products use kg; coconut and pineapple use piece. Bundle is supported in the schema and should have separate validation fixtures.

| Crop | Synthetic farm | Province | Unit | Sample PHP/unit | Stock |
|---|---|---|---|---:|---:|
| Coconut | Quezon Demo Harvest | Quezon | piece | 35 | 80 |
| Rice (palay) | Laguna Demo Field | Laguna | kg | 28 | 150 |
| Sugarcane | Batangas Demo Field | Batangas | kg | 25 | 100 |
| Pineapple | Cavite Demo Orchard | Cavite | piece | 80 | 30 |
| Coffee | Batangas Demo Field | Batangas | kg | 200 | 25 |
| Banana | Quezon Demo Harvest | Quezon | kg | 50 | 60 |
| Corn | Laguna Demo Field | Laguna | kg | 45 | 40 |
| Mango | Rizal Demo Orchard | Rizal | kg | 90 | 35 |
| Lanzones | Laguna Demo Field | Laguna | kg | 100 | 25 |
| Rambutan | Laguna Demo Field | Laguna | kg | 95 | 30 |
| Eggplant | Cavite Demo Orchard | Cavite | kg | 60 | 50 |
| Tomato | Quezon Demo Harvest | Quezon | kg | 80 | 50 |
| Squash | Cavite Demo Orchard | Cavite | kg | 65 | 24 |

Proposed categories: fruit (pineapple, banana, mango, lanzones, rambutan), vegetables (eggplant, tomato, squash), grains (rice, corn), other crops (coconut, sugarcane, coffee). Owner may refine labels; category assignments must not expand crop scope. All farmer names and prices fictional. Use authorized/generated placeholder assets only; asset permissions and demo-account access D08 are deferred.

Fixtures:
- 2 isolated sample buyers; 5 fictional verified farmers (one/province); one pending and one revoked farmer; restricted admin created by separate provisioning, not a public seed password.
- No real email, address, phone, identity or verification records. For development, use reserved example.test email patterns and fictitious addresses; no email sending for seeds. Seed passwords stored only in local environment or created by authorized Auth admin; no credentials in Git.
- Eligible seller order A (tomato 2 kg × ₱80 = ₱160), seller order B (squash 2 kg × ₱65 = ₱130) in one **illustrative** checkout. Subtotal ₱290, total not final until delivery rules approved. A has both photos and explicit acceptance; B has shipment photo, no receipt; verify A release leaves B held.
- Other fixtures: unpaid; verified payment pending fulfillment; paid unshipped cancellation pending; shipment missing; receipt confirmed but no satisfaction; dispute open; refund pending/failed; confirmed test refund vs local simulated adjustment; released allocation; late provider callback; stock reservation expiry ambiguity; sold out; reapproval; ownership violations.
- Use deterministic IDs and separate local test reset; never run destructive resets on public/demo DB. Keep catalog seed scripts separate from provider-sandbox scenario fixtures. Simulated historical transaction fixtures unmistakably labeled; no fabricated provider-confirmed real events or testimonials.

## 10. Analytics acceptance

Gross completed sales group seller orders by immutable first_completed_at (PHT reporting boundaries converted to UTC); verified test refund adjustments by verified refund completion date. Net reported period amount = gross completed sales minus period verified refunds (can be negative if refunds from prior periods, explain this rather than clamp). Simulated-only refund adjustment and held/eligible/released/disputed demo allocations are separate from provider values. Disputed is a subset of held and must not be added twice. Product volume from completed item quantities, units labeled; no conversion or forecast. Rule-based restock: available < 5 sale units and >= 3 completed orders in previous 30 days, otherwise no recommendation/insufficient history. Farmer report restricted to own seller ID; admin aggregate only.

## 11. Required acceptance tests before deployment

| Area | Must pass |
|---|---|
| Identity | Buyer cannot assign admin, farmer cannot self-verify, user cannot change account state. |
| Catalog | Draft/rejected/pending/revoked/suspended hidden publicly; edits pause; stock-only retains approval; no stale request publishes a newer version. |
| Inventory | Concurrent reservations cannot oversell; fractional kg/whole piece/bundle checked; rollback entire mixed seller cart if any row fails; retry idempotent. |
| Payment | Forged redirect, unauthorized callback, amount/currency mismatch, duplicate event and late success after expiry cannot mark invalid order paid; canonical settlement once. |
| Evidence | Buyer cannot ship, farmer cannot acknowledge receipt, third party cannot read; invalid/missing media blocked; signed URL access restricted and expires. |
| Acceptance/release | Receipt alone not acceptance; missing photos/no buyer acceptance/open case/unverified payment/no remaining amount all block admin; user cannot override; duplicate release blocked and unaffected seller stays held; competing dispute/release serialized. |
| Refund | Scope to order/item, no negative/excess amounts or double refunds; pending failure unresolved; test vs simulated reflected separately; no automatic restock. |
| Messaging/notifications | Nonmember denied list, message send and realtime subscription; client cannot impersonate author or recipient. |
| Review | One eligible review per completed order item; unrelated/incomplete case denied; moderated visibility cannot be bypassed. |
| Reports | Dates and currency/rounding verified; no double count disputed; seller isolation; verified refunds by refund date. |
| Security | RLS and grants tests on direct API and RPC, storage privacy, server-only secrets, safe error/logs, audit events; responsive/browser QA deferred to implementation. |

## 12. Decisions still open before affected code

- **D04 delivery**: seller-arranged buyer-paid delivery original concept; structured quote proposed but not approved. Fee/pickup/return delivery rules, exact state and pricing impact deferred; do not enable actual checkout before resolving them.
- **D06 policies**: high-level return recommendation accepted; 24-hour demo baseline with documented exceptions; final Privacy, Terms, Returns & Refunds, Buyer Protection wording, retention periods/support contact and post-release refund behavior need review before public use.
- **D08 asset/demo access**: approval to publish designs/logo/images, teammate credits and isolated demo-account strategy deferred. No real assets/identities or unrestricted admin credentials.
- **Provider mapping**: actual Xendit test session expiry, event IDs, signature, endpoints, payment/refund supported states and reconciliation must be validated against official docs and test integration; 15 minute nominal target not assumed.
- **Technical proposals**: crop grouping, units and precision baseline, 1–5 photo constraint / 5 MB max, one active case/order, acceptance reconfirmation after case closure, immutable first completion timestamp; review here. Checkout fees absent until approved, never silently treated as free.

## 13. Next step and GitHub backlog

The architecture and seed plan are approved as logical design. The public repository excludes private manuscript and original design materials; no database or deployment has been provisioned. Track every feature, migration, fix and test in GitHub: issue → branch → Conventional Commit → PR against dev → CI/lint/build/tests → Vercel preview → review/merge; stable release to main. First implementation: environment setup, auth + profiles, migration/RLS tests, then catalog/inventory. Payment and fulfillment later after affected decisions.

Approval means agreement to logical design, not completion of SQL migrations, policy/legal review or tests. Maintain current roadmap and update after verified implementation.

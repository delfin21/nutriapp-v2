# NutriApp 2.0 — Business Rules & State Transitions

**Milestone:** M01-03  
**Version:** 0.3 — Owner decision updates; delivery and external permissions deferred  
**Date:** 27 December 2026  
**Baseline:** Approved PRD v1.0; accepted sitemap v1.1.  
**Scope:** Non-commercial portfolio demo, synthetic data, Xendit TEST only. No live payments or payouts, actual courier services or real verification data. No implementation yet.

## 1. Confirmed direction

| Area | Already agreed |
|---|---|
| Users | Buyer, Farmer, Admin; guest may browse |
| Accounts | One primary role; admin assigned securely, not selectable during registration |
| Moderation | Admin verifies farmers and approves products before sale |
| Checkout | Group one buyer checkout into seller-specific orders and one test payment |
| Delivery | Farmer/buyer coordinate manually; no courier integration |
| Payments | Xendit TEST only, payment verified by server; admin-controlled simulated hold per seller order until buyer acceptance |
| Proof of fulfillment | Farmer must submit shipping photo; buyer must submit receiving photo before acceptance/release |
| Returns | Administrative review of paid cancellation/refunds |
| Analytics | Historical/sample data and transparent rules |
| UI | Preserve original Figma; missing screens use consistent designs |

Owner confirmations and remaining decisions are in Section 13; other technical constraints remain proposals, not provider API guarantees or commercial policies.

## 2. Roles and ownership (BR-AUTH)

- Buyer may read/write only their profile, addresses, cart, checkout, orders, conversations, notifications and eligible reviews.
- Farmer may manage only their verification, shop, products, stock, assigned seller orders, conversations and own analytics.
- Admin may perform authorized review/moderation/monitoring. Sensitive actions require deliberate confirmation and audited reasons. No unrestricted public admin password.
- Guest may see approved public listings and public shops; private details are excluded.
- Server and Supabase RLS enforce these rules; UI hiding is not authorization. All demo accounts/data must be synthetic and access controlled.

## 3. Farmer verification (BR-VER)

| State | Action | Actor | Next |
|---|---|---|---|
| not_submitted | Submit complete synthetic application | Farmer | pending |
| pending | Approve following review | Admin | verified |
| pending | Reject with reason | Admin | rejected |
| pending | Withdraw application | Farmer | not_submitted |
| rejected | Correct and resubmit | Farmer | pending |
| verified | Revoke with reason | Admin | revoked |
| revoked | Submit new application | Farmer | pending |

Unverified/revoked farmers can access own profile and verification; cannot publish/submit new listings or receive new checkout reservations. Existing authorized paid orders remain accessible for safe fulfillment or admin resolution. Revocation suspends new sales and hides affected listings from discovery; it does not delete order history or release already-paid orders.

## 4. Product approval (BR-LIST)

| State | Actor/action | Result |
|---|---|---|
| draft | Verified owner submits complete product | pending |
| pending | Admin approves | approved, public if active |
| pending | Admin rejects with reason | rejected, not public |
| pending | Farmer withdraws | draft |
| rejected | Owner edits/resubmits | pending |
| approved | Owner modifies substantive fields | pending; listing pauses public purchase |
| approved | Owner changes stock only | remains approved; availability recalculates |
| approved / draft / rejected | Owner archives when allowed | archived; hidden |
| archived | Owner restores | draft; must submit for review |

**Owner-approved reapproval model:** pause an already-approved listing when its name, description, category, price, unit or media changes. This is simpler than versioned listings for the first release. Existing orders and authorized active reservations use their immutable snapshots; outstanding reservations cannot be altered by edits. A listing can remain discoverable while sold out only if visibly unavailable; no new checkout allowed. A suspended/revoked farmer's listings are excluded regardless of listing status. Unapproved drafts never appear publicly.

## 5. Quantity, stock and money (BR-INV)

- Initial unit types: kilogram (up to 3 decimal places, e.g. 0.500 kg), piece and bundle (positive whole numbers); no conversion between units in MVP.
- Store monetary amounts as integer Philippine centavos. Compute line amount with a defined half-up rounding to centavo after unit price × decimal quantity; totals sum rounded line amounts plus explicit delivery charge. Server is authoritative.
- On-hand = physical inventory represented in stored demo stock. Reserved = active uncommitted checkout quantity. Available = on-hand minus reserved. No negative stock or reserved quantity greater than on-hand.
- Cart quantity does not reduce stock. Checkout validates approved/verified seller/product, fresh price, unit, quantity and available inventory; transactionally reserves stock across the complete cart. If any line fails, no partial checkout/reservations.
- Supplier cannot reduce on-hand below active reserved quantity. On valid paid completion, decrement on-hand and reserved together exactly once. On verified expiry/cancellation/final failure release reservation exactly once (on-hand unchanged).
- Owner-approved nominal reservation target: 15 minutes only if supported by the chosen Xendit test checkout session configuration; otherwise use the actual provider expiry. Verify official API documentation and record actual behavior before M06. The local timer alone is not proof the provider session cannot succeed.
- Reserve until verified paid, failed/cancelled/expired, or reconciliation confirms it cannot complete. During ambiguous timeout, reconcile and avoid oversell. If a late success arrives after release, create reconciliation exception; do not ship unless valid stock is reallocated through explicit audited resolution or test refund resolved.
- Stock returned only after controlled review establishes quantity available for resale; do not automatically restock delivered perishables.
- Store immutable item names, unit prices, quantities, currency and seller order address/fee snapshots for orders; edits cannot rewrite order history.

## 6. Multi-seller cart and checkout (BR-CHECKOUT)

Example synthetic order, fees shown explicitly:

| Seller | Product | Quantity | Price | Subtotal |
|---|---|---:|---:|---:|
| Demo Farm A | Eggplant | 2 kg | PHP 50/kg | PHP 100 |
| Demo Farm B | Tomato | 3 kg | PHP 40/kg | PHP 120 |
| | Delivery charges (illustrative placeholder; not a final rule) | | | PHP 0 |
| | **Parent checkout total** | | | **PHP 220** |

One buyer checkout creates two seller orders: A PHP 100 and B PHP 120, with one matching Xendit TEST payment for PHP 220. Sellers see only their order and authorized contact snapshot; buyer sees both. No real payouts, commissions, taxes or discounts.

- **Delivery design deferred by owner.** Original intent: buyer pays, farmer finds delivery, they agree through chat. Recommendation for later review: structured farmer quote with carrier/method, proposed amount and estimate, buyer approval before checkout, separate per-seller fee snapshot and consent to changes. Exact fee, pickup, courier coordination, failed delivery/refund allocation and UX are not finalized. A PHP 0 charge in the example is an illustration only, not approved free delivery; initial demo can show labeled placeholder until finalized. No real carrier booking or guaranteed delivery date.
- Each checkout has a unique client idempotency key scoped to buyer; retries re-read existing checkout rather than duplicate orders/reservations. One active payable attempt per checkout; retries after a terminal unpaid attempt start a fresh checkout, or reuse a new attempt only after explicit reconciliation of old attempt and fresh valid reservation.
- If stock or price changed before checkout, return the changed line and require a new confirmation. No client-provided price/total controls final amount.
- Preserve address and delivery instructions captured at time of checkout; changes after payment need audited admin/authorized handling rather than rewriting history.

## 7. Payments (BR-PAY)

Internal payment states (provider-specific mapping to be validated before implementation):

| State | Can transition to | Trigger |
|---|---|---|
| pending | succeeded | authenticated provider result, reference/amount/currency match |
| pending | failed, expired, cancelled | confirmed terminal provider result or safe cancellation |
| pending | reconciliation_required | ambiguous or mismatched result; no auto-fulfillment |
| reconciliation_required | succeeded, failed, expired, cancelled | explicit verified investigation |
| succeeded | partially_refunded, refunded | confirmed completed test refund(s), aggregated amounts |
| partially_refunded | partially_refunded, refunded | subsequent verified refunds, no excess refund |

Refund attempts have their own pending/succeeded/failed state; payment state remains succeeded or partially_refunded until a refund is confirmed.

- Secrets are server-only. Hosted test checkout; no collection/storage of card numbers, CVV, bank credentials or real money.
- Webhook authentication and provider event reference are verified; deduplicate unique event IDs, validate expected checkout/payment amount/currency and process in a database transaction.
- A browser redirect is not proof of payment. Result view reads server-confirmed state, including pending or reconciliation-required.
- Duplicate success cannot decrement stock twice. Failed/expired callback after accepted success cannot revert paid state. Late/mismatched/unknown payment flagged for reconciliation; avoid overwriting success state or creating extra seller order.
- Xendit API paths, supported payment methods, event names, signature mechanisms, expiry behavior and refund API are intentionally not invented here; confirm current official documentation and test environment in M06.
- In test mode, display test payment and references unmistakably; no real payment assistance or payout transfers.

## 8. Seller fulfillment (BR-ORD)

| Current state | Next state | Authorized action |
|---|---|---|
| awaiting_payment | pending_fulfillment | Server, valid test payment and committed allocation |
| awaiting_payment | cancelled | Server/authorized buyer after provider cancellation or terminal unpaid state |
| pending_fulfillment | to_ship | Assigned farmer prepares valid paid order |
| to_ship | shipped | Assigned farmer submits required shipment photo and records manual demo dispatch |
| shipped | delivered | Assigned buyer submits required receiving photo and confirms physical receipt; farmer may record arrival but cannot confirm receipt for buyer |
| delivered | completed | Buyer explicitly accepts satisfactory goods; both required photo records present; no open case |
| pending_fulfillment / to_ship | cancelled | Approved cancellation and controlled full seller-order test refund completion, if applicable |
| any active paid status | same status + open case flag | Eligible return/refund request; not a silent change of payment or fulfillment |

No jumping backwards, shipping unpaid orders or unrelated farmer mutations. Order statuses are seller-specific; parent checkout state derived from its seller orders/payment. Keep status history with actor, time, previous/next state. Shipment is demo, not live carrier tracking. Buyer may accept only their own delivered order, after both evidence checkpoints and no unresolved dispute. Acceptance is an order event distinct from receipt and payment release. If a return case is open, block acceptance/release and other incompatible actions until resolved. No automatic completion or release time in initial demo.

## 8A. Buyer protection: simulated admin-held funds and proof of shipment/receipt (BR-PROT)

**New owner-confirmed requirement (27 December 2026):** Payment remains held under admin control until the buyer says the received products are satisfactory. Both the farmer and buyer must submit product photos at shipment and receipt respectively. This is intended to reduce fraud and disputes, not guarantee that scams cannot occur.

**Simulation boundary:** Xendit TEST payment success is separate from an internal, fictional seller allocation ledger. A held amount is a demo application record, not real escrow, custody, a wallet balance or a transfer. Admin releases only a simulated allocation. A live commercial version would require separate provider capability verification, appropriate approval and legal/compliance assessment; no actual custody is implemented or implied.

### Evidence checkpoints

| Checkpoint | Uploader | Required action |
|---|---|---|
| Shipment | Assigned farmer | At least one product/package photo linked to their seller order, recorded before marking shipped |
| Receipt | Assigned buyer | At least one photo of products/package received linked to that seller order, recorded before confirming received |
| Acceptance | Same buyer | Explicit Satisfied/Accept action after both photo records exist, delivery confirmed and no open dispute |
| Problem | Same buyer | Report issue with reason and relevant evidence; keep allocation held and route to admin review |

Proposed upload settings: JPEG/PNG/WebP only; up to 5 MB per file, up to 5 photos per checkpoint, at least one valid image. Validate decoded image, size and type server-side, strip unnecessary EXIF metadata, retain upload timestamp/actor/order/stage. These constraints can be confirmed at design/implementation. Store privately with order-scoped authorization and short-lived signed access; only order buyer, assigned farmer and authorized case/admin reviewer can view. No ID cards, faces, address labels, location metadata or sensitive data required. Evidence is not publicly displayed, cannot be silently replaced/deleted after confirmation, and does not independently prove authenticity. Append corrections/audit if required. Demo uses synthetic or authorized non-sensitive product images.

### Per-seller allocation ledger (independent of payment and fulfillment)

| State | Condition / next state |
|---|---|
| awaiting_payment | No funds are allocated until verified test payment |
| held | Verified test payment creates each seller's simulated allocation once; goods not accepted or dispute pending |
| held + dispute flag | Buyer reports issue; freeze release; admin reviews/refunds if approved |
| release_eligible | Explicit buyer acceptance after receipt and both photos, no open dispute, remaining amount reconciled |
| released | Authorized admin intentionally approves simulation once; record actor/time/reason and accepted amount |
| refunded / partially_refunded | Confirmed test refund or distinctly labeled simulated adjustment; update remaining held amount; never exceed original allocation |

Release is an admin-only, server-validated idempotent transaction. No admin override for missing buyer acceptance, no release solely on uploaded photo, farmer dispatch, arrival, payment success or elapsed time. If buyer is silent, allocation stays held and admin may contact/review; no automatic release. Disputes can end in refund/resolution, but release of any remaining held amount requires explicit buyer acceptance. If a case opens after eligibility but before release, return allocation to held. Already released cases cannot create duplicate release; refund work must reconcile amounts with prior release without negative balances. Exact post-release dispute treatment remains a future policy decision; initial demo cases before release are priority.

For multi-seller purchases, each order has its own shipment evidence, receipt evidence, buyer acceptance and allocation. Accepting Seller A does not release Seller B's allocation. The server tracks amount originally allocated, eligible/held/released/refunded amounts and audit event references. Admin dashboard shows held, eligible, released and disputed amounts separately; farmer earnings shows only demo recoverable/held/released amounts clearly labeled. No real payout or withdrawal UI.

## 9. Cancellation and return/refund policy (BR-RET)

Owner approved the recommended approach and requested separate **Privacy Policy** and **Returns & Refunds Policy** documents. Below is the demo planning baseline; formal policy wording still needs owner review and, for any commercial version, relevant legal/compliance review. This is not a statement of real-world consumer law:

- Unpaid checkout may be cancelled by buyer; release stock only after provider cancellation/expiry or confirmed safe terminal state.
- Paid but unshipped seller order: buyer submits cancellation request, admin reviews. If approved, begin full test refund scoped to that seller order. Do not mark cancelled/refunded until refund resolution confirmed; pause shipping while case open.
- Shipped/delivered/completed seller order: buyer may request return/refund for missing, wrong or materially defective item, **within 24 hours after delivery** (recommended demo baseline for policy drafting), with reason and synthetic evidence where available; any received-item photo is mandatory at the receipt checkpoint even when reporting a problem. A missing delivery can be reported without a receiving photo; keep the allocation held. Shipped-but-undelivered issues become support cases, not confirmed returns. Allow admin exception with recorded rationale; this time limit is a proposed simulation rule only and never triggers automatic acceptance or release.
- Request flow: requested → under_review → approved/rejected → resolved; refund attempt separately pending → succeeded/failed, retried safely with reference. On failure maintain unresolved case and do not claim refund was paid.
- Partial refunds limited to remaining refundable amount for the affected order/item allocation, explicitly itemized; no entire multi-seller checkout refunded for one farmer's issue. Prevent cumulative refunds above verified paid amount.
- Do not automatically restock returned or spoiled produce. Admin/farmer records disposition and approved restock separately when appropriate.
- If test provider cannot simulate a particular refund type, implement an explicitly labeled internal demo outcome. Never present it as provider-confirmed or real money. Keep provider/test and simulated records distinguishable; payment aggregate only uses verified test provider refund records, with simulated cases shown separately.
- Admin actions audited with reason; eligible request and status transitions enforced server-side.

## 10. Messaging, notifications and reviews (BR-COM)

Only authorized conversation participants can read or write messages. Prevent impersonation and client-supplied participant IDs from granting access. Message content is plain text/safely escaped. Rate-limit abuse and retry with a unique send identifier.

Create notifications for role-appropriate verification, listing, payment, fulfillment, case and message events. Read state is per recipient; dedup event references. Never include private payment/identity information in a public notification.

Review eligibility: buyer owns a completed order item, no unresolved case blocking eligibility, one review per order item; rating integer 1–5. Buyer may edit own review; admin can hide abusive content with reason. Product rating calculated from visible eligible reviews only; no fabricated real customer endorsements.

## 11. Analytics and demo seed data (BR-ANA)

- Report completed seller-order sales by completion time, with completed/verified refund adjustments using refund completion time; display gross completed sales, verified refunds, net reported amount, quantities and top products separately. For date range reconcile opening/period adjustments transparently; never subtract more than paid. Report simulated refund outcomes separately.
- All monetary values are synthetic test values, not farm income or seller payout. No live market price or crop forecasts.
- First recommendation rules: approved product has low available stock (proposed threshold under 5 sale units) and repeated demand (three completed orders containing it in last 30 days) → suggest restock; explain inputs. Insufficient history: no recommendation. Tune only with documented demo data.
- Owner-approved seed scope: manuscript Chapter 1 Scope and Delimitations (p. 8): coconut, rice (palay), sugarcane, pineapple, coffee, banana, corn, mango, lanzones, rambutan, eggplant, tomato and squash. No cabbage or other crop outside this list. Use synthetic CALABARZON farm/shop names, prices, stock and sample product records. Use licensed/authorized photos; no real farmers' contact data or unsupported claims of actual suppliers.
- Store times in UTC, display Asia/Manila; use local date boundaries converted to UTC for date filters. All permissions scope analytics by seller or authorized admin.

## 12. Test-first acceptance matrix

| ID | Edge case | Expected result |
|---|---|---|
| T01 | Buyer sends admin role in signup | Role escalation denied |
| T02 | Revoked farmer submits/publishes product | Denied; existing orders preserved |
| T03 | Pending listing searched by guest | Hidden |
| T04 | Approved price edited with active reservation | Listing paused; original reservation snapshot unchanged |
| T05 | Two buyers try to buy last 1 piece | Only one valid reservation |
| T06 | Changed price in cart | Must reconfirm server total |
| T07 | Duplicate checkout submit | Same checkout, no extra stock reservation |
| T08 | Fake success redirect or invalid webhook | Remains unpaid |
| T09 | Duplicate verified success | Single payment commit, inventory deducted once |
| T10 | Webhook amount/currency mismatch | Reconciliation exception, no fulfillment |
| T11 | Expired reservation, then late success | Review/reconcile; no automatic shipment |
| T12 | Expired unpaid checkout | Reservations released exactly once |
| T13 | Farmer updates unrelated order | Denied |
| T14 | Farmer ships unpaid or skips states | Denied |
| T15 | Buyer opens refund for another buyer's order | Denied |
| T16 | Refund Seller A only | Seller B unaffected; payment aggregate correct |
| T17 | Duplicate/oversized refund | No excess refund or inconsistent state |
| T18 | Refund failure | Case unresolved; no false refunded status |
| T19 | Unauthorized conversation read or review | Denied |
| T20 | Analytics across multiple sellers and refund dates | Totals/permissions/date boundaries reconcile |
| T21 | Farmer tries to ship without valid shipment evidence | Denied |
| T22 | Buyer tries to accept without receipt evidence or shipment evidence | Denied |
| T23 | Farmer or admin attempts acceptance on buyer's behalf | Denied |
| T24 | Admin attempts release before explicit buyer acceptance or with open dispute | Denied; funds remain held |
| T25 | Buyer accepts Seller A only | Only Seller A becomes eligible; Seller B remains held |
| T26 | Two concurrent admin release requests | Exactly one simulated release recorded |
| T27 | Buyer remains silent / delivery timeout | No automatic release |
| T28 | Unrelated user requests photo or signed URL | Denied |
| T29 | Buyer reports received-item problem | Disputed allocation stays held; admin sees evidence |
| T30 | Refund/release race or amount exceeds remaining allocation | Atomic checks reject over-allocation or double payout |

## 13. Approval decisions

| Decision | Recommendation |
|---|---|
| Listing edits — approved | Pause approved listing for substantive changes until reapproved; stock-only updates remain approved |
| Delivery — deferred | Buyer pays, farmer arranges, negotiate through chat (original plan); exact fees, pickup, carrier, quote UX and refund allocation to discuss later. Structured quote is recommendation only. |
| Reservation — approved target | Nominal 15 minutes if Xendit permits; use verified provider expiry otherwise; reconcile ambiguity |
| Units | kg (3 decimal places), piece, bundle |
| Returns — recommendation accepted | Draft Privacy Policy and Returns & Refunds Policy; recommended 24-hour demo window after delivery, admin-reviewed documented exceptions and paid unshipped cancellation request; policy wording to review |
| Order completion | Buyer manually confirms receipt; no auto-completion |
| Payments/refunds | Test only; verified provider results distinct from labeled simulated outcomes |
| Buyer protection (confirmed) | Admin-controlled simulated hold, mandatory shipping/receiving photos, explicit buyer acceptance, no release while disputed or silent |
| Reporting — approved | Completed sales with verified refunds by refund date; held and released amounts separate; simulated outcomes separate |
| Seed data — approved | 13 crop types explicitly named in manuscript; fictional CALABARZON catalog; authorized assets |
| Design assets/demo access — deferred | D08 to revisit; no public use permission inferred |
| Xendit state mappings — deferred to integration | Finalize using actual provider test responses/documentation before payment mutations are enabled |

Owner decisions recorded 27 December 2026. Proceed with missing-page design previews and ERD while keeping deferred delivery/pickup, privacy/returns policy wording, asset permissions/demo access and provider state mapping dependencies explicit. Units and detailed evidence upload settings remain proposed technical defaults. Derive issue acceptance criteria from this file; update roadmap when milestone acceptance is confirmed.

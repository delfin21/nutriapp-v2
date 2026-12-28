# NutriApp contributor instructions

Read docs/ROADMAP.md, PRD.md, BUSINESS-RULES.md, SITEMAP.md and DATABASE-ARCHITECTURE.md before changing affected flows.

- Every feature, fix, test and documentation change: linked issue → branch from dev → small Conventional Commit → PR into dev → relevant tests and build → review → merge. Stable releases only through dev → main release PR. Never force push or commit directly to protected branches after bootstrap.
- Preserve the 23 original Figma references and approved new-screen designs; no unapproved major visual redesign. Test desktop/tablet/mobile and accessibility.
- Use fictional CALABARZON data and only 13 manuscript crop types. No real verification files, addresses, card info or bank credentials.
- Xendit TEST only; separate provider-confirmed tests from simulated allocations and adjustments. No real custody or payout. Verify current provider-specific behavior before integration. Client redirects aren't payment proof.
- Server-enforce role/owner/state and RLS. Admin-only release requires verified test payment, both photo checkpoints, explicit buyer acceptance, no blocks/disputes and a positive reconciled allocation; never release on timer or another seller's acceptance.
- Use integer PHP centavos, decimal quantity, atomic stock/reservation operations and idempotent events. No client-authoritative totals or status.
- D04 delivery, final policy wording, privacy retention, asset permissions/demo accounts and provider-specific mappings remain open. Do not assume free delivery or public asset rights.
- Never store secrets in Git, public client variables or logs; .env.example holds placeholders. No destructive DB resets outside explicitly identified local test environments.
- Verify requested checks, describe failures honestly. Do not claim deploy, tests or merge without evidence. Ask before scope-changing decisions.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

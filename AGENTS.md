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

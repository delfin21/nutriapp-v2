# NutriApp 2.0

NutriApp is a portfolio rebuild of a FEU Alabang capstone agricultural marketplace connecting fictional CALABARZON smallholder farmers and buyers.

## Current status

Planning baseline approved and repository foundation merged (PR #2). The Next.js scaffold is the first implementation task (#19). No live service, Supabase project, Xendit checkout, Vercel deployment or public demo exists yet.

## Planned stack

- Next.js App Router / TypeScript / Tailwind CSS / shadcn/ui
- Supabase PostgreSQL (RLS), Auth, Storage and Realtime
- Xendit TEST mode only
- Vercel previews and demo deployment
- GitHub issues, feature branches, pull requests and Actions

## Scope and safety

The first release is non-commercial and uses synthetic data. Simulated per-seller held allocations are **not actual escrow, payment custody, seller payouts, withdrawals or real money**. A verified test payment, both order photo records, explicit buyer acceptance, no unresolved dispute, and deliberate admin authorization are separate requirements. This public repository contains only the rebuild planning and implementation; original team assets, manuscript, demo credentials and unapproved materials must remain private until permission and release checks are finalized. Do not commit the raw manuscript/Figma exports, personal data, production credentials or real verification records.

## Project documents

- [Roadmap](docs/ROADMAP.md)
- [Product requirements](docs/PRD.md)
- [Sitemap](docs/SITEMAP.md)
- [Business rules](docs/BUSINESS-RULES.md)
- [Database architecture and seed plan](docs/DATABASE-ARCHITECTURE.md)
- [Issue backlog](docs/BACKLOG.md)
- [Repository setup guide](docs/GITHUB-SETUP.md)
- [Contributing workflow](CONTRIBUTING.md)

## Local development

Install Node.js 24 (see .nvmrc) and npm. In the repository root:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. This is a development placeholder, not the final Figma-based UI.

```bash
python3 scripts/validate_backlog.py
npm run lint
npm run typecheck
npm test
npm run build
```

The app uses the official Next.js TypeScript/Tailwind scaffold and manually configured shadcn/ui tokens, aliases and utility helper. The shadcn registry was unreachable during setup, so CLI component generation remains to be verified. The Next.js ESLint configuration still brings several plugins declaring older peer ranges; npm may warn while installing, but the current lint and build checks pass. Do not use real credentials or original unapproved assets.

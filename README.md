# NutriApp 2.0

NutriApp is a portfolio rebuild of a FEU Alabang capstone agricultural marketplace connecting fictional CALABARZON smallholder farmers and buyers.

## Current status

Planning baseline approved; application development has not started. This starter establishes repository conventions and a proposed issue backlog. No live service, Supabase project, Xendit checkout, Vercel deployment or public demo exists yet.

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

Run `python scripts/validate_backlog.py` from the repository root to validate the starter issue manifest. Application commands will be added in M02-03 and verified before CI is marked ready.

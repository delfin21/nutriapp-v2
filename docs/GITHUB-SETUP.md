# GitHub setup (M02-01 / M02-02)

Repository: `delfin21/nutriapp-v2`, public by owner decision. No license selected yet; the original manuscript, team design exports, unapproved assets, real identities and secrets remain private. The initial README seed commit is the sole bootstrap exception to issue-linked PR flow.

Main is the stable release branch; dev is the development target. Require pull requests and CI on both where available; disable force pushes and deletion. Repository settings/rulesets must be configured and verified separately. Owner reviews PRs before merge. No paid upgrade without approval.

## Issues and project

Use docs/BACKLOG.md and docs/backlog.json. Each task has a stable roadmap ID, priority, milestone code and acceptance criteria. Publish without duplicates; use real GitHub milestones/labels/project only once configured. Track acceptance and link each PR. No due dates until agreed.

## First batch

1. M02-01 / M02-02: repository and branches; verify protections/project controls.
2. M01-07 / M02-04: publish backlog and starter via PR.
3. M02-03 / M02-06: initialize Next.js, TypeScript, Tailwind, shadcn/ui, lint, typecheck, test and build.
4. M02-05: isolated Supabase dev environment and initial migrations/seed/RLS.
5. M02-07 / M02-08: Vercel preview and demo settings; verify separation.

CI is draft until it runs successfully on GitHub. No application or external service is provisioned.

# Development workflow

1. Create or choose the GitHub issue with roadmap ID, acceptance criteria, dependencies and tests.
2. Sync dev, then create one focused branch, e.g. `feature/M03-01-registration`, `bugfix/M06-08-webhook-replay`, `test/M03-06-role-isolation`, `docs/M01-03-delivery-rules`.
3. Make changes and focused tests. Use Conventional Commits: `feat(auth): add buyer registration`, `fix(payments): deduplicate verified events`, `test(auth): deny role escalation`, `docs: update development roadmap`.
4. Inspect diff, run lint/typecheck/tests/build when app exists, validate relevant migrations and no secret/PII leaks.
5. Push branch and open PR targeting dev; reference the issue (GitHub closing keywords may close only on the default branch; manually close after accepted dev merge if needed). Include testing evidence, screenshots if UI, known limitations, migration/rollback notes.
6. Verify CI and Vercel preview where relevant. Owner reviews acceptance. Merge via PR, no direct dev or main changes. Do not claim that branch rules are enforced until verified.
7. Release PR dev → main; verify CI, smoke test stable deployment, tag and write release notes. Emergency fix branch from main, PR into main, then backport into dev.
8. Mark roadmap item complete only after acceptance, and update issue/project status. Keep noncritical known limitations tracked.

## Definition of done
- Linked issue and PR, acceptance criteria met
- Relevant automated checks passed; UI tested where relevant
- No secrets or personal data
- Docs/migrations/tests updated
- CI and preview reviewed where relevant
- Merge and resulting state verified

One-time bootstrap exception: the initial GitHub repository creation/branch setup requires a seed commit. All work after that is issue/PR tracked.

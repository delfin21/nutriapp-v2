# NutriApp — Supabase Development

Local backend environment for NutriApp 2.0.

## Requirements

- Node.js 24.24.0
- npm
- Git
- Docker Desktop
- WSL 2 (Windows)

## Local Setup

1. Open the repository in VS Code.
2. Start Docker Desktop.
3. Run `npm ci`.
4. Run `npm run db:start`.
5. Copy `.env.example` to `.env.local`.
6. Run `npm run db:status` to obtain local API details.
7. Configure the local URL and publishable key in `.env.local`.
8. Run `npm run dev` to start the application.

## Local Services

| Service         | URL                    |
| --------------- | ---------------------- |
| API             | http://127.0.0.1:54321 |
| Supabase Studio | http://127.0.0.1:54323 |
| Mailpit         | http://127.0.0.1:54324 |

## Database Commands

- `npm run db:start` — Start local Supabase.
- `npm run db:stop` — Stop local Supabase.
- `npm run db:status` — Show local service status.
- `npm run db:test` — Run database tests.
- `npx supabase migration new <name>` — Create a migration.
- `npx supabase migration up` — Apply pending local migrations.

## Database Reference Data

The initial migrations create four categories and thirteen
crop types from the approved CALABARZON seed plan.

## Security

- Never commit .env.local or real credentials.
- Use fictional development data only.
- Enable RLS when creating application tables.
- Never run destructive resets on hosted databases.
- Do not expose local services to untrusted networks.

## Testing

Database tests are located in supabase/tests/database.

Run database tests, lint, type checking, application tests,
and the production build before opening a pull request.

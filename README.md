# treatwish.

Membership and rewards club for Great Britain. Monorepo for the website and (later) the iOS/Android app.

| Path | What |
|---|---|
| `apps/web` | Website, Next.js + Tailwind. Mobile-first. |
| `apps/mobile` | Expo app (later phase) |
| `packages/core` | Shared TypeScript: pricing, company details, benefit categories, validation (zod) |
| `packages/payments` | Payment layer: one interface, sandbox processor now, real processor adapters later |
| `packages/tokens` | Brand tokens (colours, fonts) shared by web and app |
| `docs/` | Plan (`PLANO.md`) and architecture (`ARQUITETURA.md`) |

## Run locally

```bash
pnpm install
cp apps/web/.env.example apps/web/.env.local
pnpm dev            # http://localhost:3000
pnpm typecheck && pnpm test && pnpm build
pnpm --filter @treatwish/web e2e   # Playwright, after a build
```

## Switches (apps/web/.env.example)

- `PAYMENTS_MODE=sandbox` (default): the full join, pay, renew, cancel journey works against a test processor; nobody is charged. Live needs `PAYMENTS_LIVE_APPROVED=true` and a real processor adapter. See `docs/GO-LIVE.md`.
- `DRAWS_ENABLED` + `DRAWS_LEGAL_APPROVED`: prize draws stay closed until both are true.
- `DATA_STORE=memory` is for development only (refused in production); Supabase comes next.
- Photos: see `docs/FOTOS.md`.

## Rules

- Brand colours, fonts and the wordmark are fixed. Don't redesign them.
- Customer copy in en-GB. No invented partners, offers, winners or reviews.
- No real charges or prize draws before financial and legal approval.

# treatwish.

Membership and rewards club for Great Britain. Monorepo for the website and (later) the iOS/Android app.

| Path | What |
|---|---|
| `apps/web` | Website, Next.js + Tailwind. Mobile-first. |
| `apps/mobile` | Expo app (later phase) |
| `packages/core` | Shared TypeScript: pricing, company details, benefit categories, validation (zod) |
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

## Site modes

`NEXT_PUBLIC_SITE_MODE=prelaunch` (default): every call to action leads to the waiting list and no payment is possible.
`open` is only for after payments are approved for live use (see `docs/ARQUITETURA.md`, section 4).

## Rules

- Brand colours, fonts and the wordmark are fixed. Don't redesign them.
- Customer copy in en-GB. No invented partners, offers, winners or reviews.
- No real charges or prize draws before financial and legal approval.

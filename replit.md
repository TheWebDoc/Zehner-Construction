# Zehner Construction Solutions

A client-authorized recreation of Zehner Construction Solutions' marketing website with a hero quote form and additional calls to action.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm --filter @workspace/zehner-construction run dev` — run the website through its managed workflow
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/zehner-construction/` — public marketing website and local brand images
- `lib/api-spec/openapi.yaml` — inquiry submission contract
- `lib/db/src/schema/quote-requests.ts` — stored project inquiries
- `artifacts/api-server/src/routes/quote-requests.ts` — validation and inquiry submission

## Architecture decisions

- Preserve the original client's branding, imagery, copy, and page structure rather than redesigning it.
- Quote requests are stored in PostgreSQL. No email delivery provider is connected; do not claim notifications were delivered.
- Inquiries are private; there is intentionally no unauthenticated endpoint listing submissions.

## Product

Home, services, about, and contact pages for residential construction in Kelowna and the Okanagan Valley. The quote form collects name, phone, email, service selection, and an optional message.

## User preferences

The user requested a near-exact duplicate of their client's existing website, with extra calls to action and the contact form placed in the hero.

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details

# JL Interiors

A conversion-focused rebuild of the client's JL Interiors construction website, preserving its original branding and copy.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm --filter @workspace/jl-interiors run dev` — website; use the managed workflow to supply routing configuration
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

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

The website includes Home, Renovations, Services, four dedicated service pages, Projects, About Us, Careers and Contact.
Enquiries are saved to PostgreSQL and receive a reference number. Email notifications are not connected; do not claim email delivery or guaranteed follow-up. There is deliberately no public enquiry-list endpoint.

## User preferences

This is the user's client's website. Preserve the original wording, logo, photos, fonts, colours and branding from jlinteriors.ca. The requested changes are faster loading, conversion-focused presentation, a hero contact form, more CTAs and four separate service pages.

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details

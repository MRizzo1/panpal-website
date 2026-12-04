# PanPal Stack

This is the source of truth for project-level technical choices. Update it when decisions change instead of relying on chat history.

## Product

- Name: PanPal.
- Purpose: AI-powered cooking helper.
- Primary user flow: authenticate, upload food or cooking media, review AI-assisted analysis, and revisit previous uploads in a gallery.
- Product tone: practical, calm, visual, and trustworthy.

## Application Stack

- Framework: Next.js App Router.
- Runtime language: TypeScript.
- UI: React, Tailwind CSS, Radix primitives, lucide-react icons.
- Server routes: Next.js route handlers under `src/app/api`.
- Auth: Auth0 via `@auth0/nextjs-auth0`.
- Data fetching/cache: TanStack Query.
- Local/global state: Zustand.
- Validation: Zod.
- Formatting: Prettier with Tailwind plugin.
- Linting: ESLint with Next.js config.
- Testing: Vitest + React Testing Library (jsdom), colocated `__tests__/` folders.

## Repository Layout

- `src/app`: pages, layouts, API routes, and app routing.
- `src/modules`: feature-level modules and views.
- `src/widgets`: reusable UI components.
- `src/lib`: shared clients, stores, helpers, and utilities.
- `src/types`: shared TypeScript types.
- `public`: static assets.

## Current Conventions

- Keep reusable primitives in PascalCase folders under `src/widgets`.
- Keep product flows under `src/modules`.
- Prefer shared type files in `src/types` when data crosses module boundaries.
- Use lucide-react for action icons.
- Use existing Auth0 helpers before adding auth abstractions.
- Keep route handlers narrow: parse input, call shared logic, return predictable responses.
- Use `src/lib/httpClient` for outbound HTTP. Do not add raw `fetch` in routes, services, hooks, or components.

## Decisions

- Authentication provider: Auth0.
- UI primitive strategy: local widgets wrapping Radix/React patterns.
- Styling: Tailwind CSS.
- App shell: protected authenticated dashboard/gallery experience.
- Test strategy: Vitest + RTL, colocated `__tests__/`; MSW and Playwright deferred (`docs/decisions/2026-12-03-frontend-test-strategy.md`).

## TBD Decisions

- Persistent database/storage provider.
- Media object storage provider.
- AI analysis provider and response contract.
- Deployment environment and environment variable policy.

When a feature depends on a TBD item, pause and make a decision in `docs/decisions/` before implementing broad infrastructure.

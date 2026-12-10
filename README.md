# PanPal Website

> Part of the [PanPal](https://github.com/MRizzo1/panpal-hub) project. See also: [panpal-service](https://github.com/MRizzo1/panpal-service) (backend).

PanPal is an AI-powered cooking helper. This repository is the Next.js App Router frontend that authenticates users, uploads food media, surfaces AI-assisted analysis, and lets users revisit previous uploads in a gallery. It pairs with the [panpal-service](https://github.com/MRizzo1/panpal-service) Spring Boot backend.

See [`stack.md`](./stack.md) for product, stack, and convention details.

## Getting Started

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The backend service must be reachable at `API_URL` (defaults to `http://localhost:8080`). To run it locally, see the [panpal-service README](https://github.com/MRizzo1/panpal-service).

## Environment Variables

Create `.env.local` at the repo root with:

| Variable              | Required | Purpose                                                                      |
| --------------------- | -------- | ---------------------------------------------------------------------------- |
| `AUTH0_DOMAIN`        | yes      | Auth0 tenant domain.                                                         |
| `AUTH0_CLIENT_ID`     | yes      | Auth0 application client ID.                                                 |
| `AUTH0_CLIENT_SECRET` | yes      | Auth0 application client secret.                                             |
| `AUTH0_SECRET`        | yes      | 32+ byte secret used to encrypt the session cookie.                          |
| `APP_BASE_URL`        | yes      | Public URL of this app (e.g. `http://localhost:3000`).                       |
| `AUTH0_AUDIENCE`      | yes      | Auth0 API audience expected by `panpal-service` (e.g. `http://panpal.auth`). |
| `API_URL`             | yes      | Backend base URL. Server-only; do not prefix with `NEXT_PUBLIC_`.            |

Notes:

- `API_URL` is read only inside Next route handlers under `src/app/api/*` and is intentionally not exposed to the browser bundle. The browser always talks to same-origin `/api/*` routes, which forward to the backend with a Bearer access token from Auth0.
- Auth0 routes (`/auth/login`, `/auth/callback`, `/auth/logout`, `/auth/profile`) are mounted by the Next 16 proxy file at [`src/proxy.ts`](./src/proxy.ts).

## Scripts

- `npm run dev` — start the dev server.
- `npm run build` — production build.
- `npm run start` — run the production build.
- `npm run lint` / `npm run lint:fix` — ESLint.
- `npm run format` / `npm run format:check` — Prettier.

## Project Layout

```text
src/app        Pages, layouts, and Next.js route handlers.
src/modules    Feature modules (Auth, Dashboard, Gallery, AnalysisDetail, Layout).
src/widgets    Reusable UI primitives (shadcn-flavored).
src/services   API client services consumed by hooks.
src/hooks      TanStack Query hooks and helpers.
src/lib        Auth0 client, stores, and utilities.
src/types      Shared TypeScript types.
src/styles     Global styles.
docs/          Decisions, features, plans, and knowledge notes.
```

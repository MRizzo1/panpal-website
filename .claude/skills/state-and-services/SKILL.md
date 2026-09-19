---
name: state-and-services
description: State management, API route, query, mutation, and service helper conventions for PanPal.
stack: nextjs, react, typescript, zustand, tanstack-query
loaded_when: Working with state, hooks, API routes, media calls, auth, or service helpers.
---

# State And Services

## State Layers

| Layer                | Location                           | Use For                                         |
| -------------------- | ---------------------------------- | ----------------------------------------------- |
| Server state         | TanStack Query                     | API data, cache, mutations                      |
| Global client state  | Zustand stores in `src/lib/stores` | Auth/session and cross-route UI state           |
| Local state          | Component hooks                    | Forms, modal open state, transient interactions |
| Server request state | API route handlers                 | Request parsing, auth checks, response shaping  |

Rules:

- Derive values instead of storing duplicates.
- Use granular Zustand selectors to avoid avoidable re-renders.
- Keep server data in TanStack Query, not Zustand.
- Keep Zustand for client state only.

## API Routes

- Route handlers live under `src/app/api`.
- Validate external input before use.
- Check auth and ownership for protected media/analysis operations.
- Return predictable response shapes.
- Avoid leaking internal provider errors to the client.

## TanStack Hook File Organization

Group TanStack Query hooks by domain into two files per domain folder:

- `use-<domain>-queries.ts` — all query hooks for that domain.
- `use-<domain>-mutations.ts` — all mutation hooks for that domain.
- `constants.ts` — query key constants.

Do not create one file per hook. Keep all domain queries together and all domain mutations together.

```text
src/hooks/queriesMutations/<domain>/
  use-<domain>-queries.ts
  use-<domain>-mutations.ts
  constants.ts
```

## HTTP Client

- All outbound HTTP in app, service, hook, and API-route code uses `httpClient` from `src/lib/httpClient`.
- Do not call `fetch(` outside `src/lib/httpClient/**`.
- Keep return types explicit.
- Keep cancellation/error behavior consistent with existing helpers.
- Client services call Next.js `/api/*` with default credentials.
- API routes calling `API_URL` pass `Authorization: Bearer` and `withCredentials: false`, then map `FetchError` through `getRouteFetchError` to `{ error: string }`.
- Allowed exceptions: `httpClient` internals, and third-party SDKs we do not own (Auth0, Next.js).
- Do not add Axios, ky, or a second HTTP wrapper.

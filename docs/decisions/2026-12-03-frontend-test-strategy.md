---
date: 2026-12-03
status: approved
---

# Decision: Frontend Test Strategy

## Context

panpal-website had zero automated tests. The backend already uses JUnit 5 + SpringBootTest + EmbeddedKafka. The hub `stack.md` listed "Test strategy beyond lint/build checks" as TBD for both repos.

## Decision

**Vitest + React Testing Library (RTL) + jsdom**, with colocated `__tests__/` folders.

### What's in

- **Runner:** Vitest (ESM-native, fast, TypeScript-first)
- **Component testing:** `@testing-library/react` 16+ with `@testing-library/dom` peer
- **DOM:** jsdom
- **Mocking:** `vi.mock` / `vi.fn` for fetch and external modules
- **Test location:** `__tests__/` folder colocated next to the code it tests (e.g., `src/widgets/Button/__tests__/Button.test.tsx`, `src/lib/services/__tests__/MediaService.test.ts`)

### What's out (deferred)

- **MSW** — network mocking library. Deferred until fetch-heavy test volume justifies the setup.
- **Playwright E2E** — requires running backend + test Auth0 tenant. Deferred until deployment environment is decided.
- **Server Component rendering** — async RSCs can't be rendered by RTL. Test their data logic separately; full coverage waits for E2E.

### Why Vitest over Jest

- Native ESM without transform workarounds
- No `next/jest` + SWC config needed
- Existing test-automation skill examples already use Vitest imports
- Faster watch mode

### Known compatibility notes

- `server-only` imports throw under jsdom → alias to empty module in Vitest config
- `next/navigation` → mock in test setup
- Auth0 SDK (`@auth0/nextjs-auth0/client`) → mock `useUser`
- TanStack Query → fresh `QueryClient` per test with `retry: false`
- Zustand stores → reset between tests

## Consequences

- TBD in `stack.md` is resolved for the frontend half.
- Backend strategy (JUnit 5 + SpringBootTest) was already de facto — no change needed there.

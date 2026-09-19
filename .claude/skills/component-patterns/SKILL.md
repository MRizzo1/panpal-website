---
name: component-patterns
description: React component, data fetching, loading state, and UI composition patterns for PanPal.
stack: react, typescript, tanstack-query
loaded_when: Writing or modifying React components, modules, views, or data fetching logic.
---

# Component Patterns

## Component Shape

- One component per file. A view file renders layout and composition — child widgets live in their own files.
- Keep prop interfaces close to the component unless shared.
- Extract repeated UI into `src/widgets` when 2+ modules use it (StatusBadge, ScoreDisplay).
- Extract feature-only UI into `src/modules/<Module>/widgets/<WidgetName>/index.tsx` (GalleryCard, MediaCard).
- Keep server components as server components unless hooks, browser APIs, or event handlers require `"use client"`.

## Shared Hooks

- Extract duplicated patterns (auth guard, scroll lock, debounce) into `src/hooks/use-<name>.ts`.
- Example: `useAuthGuard` replaces duplicated `useUser` → redirect → loading → null across views.

## Data Fetching

- Use TanStack Query for server data in client components.
- Use existing query/mutation helpers when available.
- Keep query keys stable and specific.
- Separate initial loading from background refresh when the UI needs different states.
- Include practical empty, loading, error, and retry states.

## State

- Use local component state for ephemeral UI state.
- Use Zustand for cross-component client state.
- Do not duplicate state that can be derived from existing data.
- Keep Auth0/session data behind existing auth helpers and stores.

## UI States

Every meaningful user workflow should account for:

- Initial loading.
- Empty state.
- Error state.
- Retry or recovery action.
- Successful completion.
- Mobile layout.

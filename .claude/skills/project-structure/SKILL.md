---
name: project-structure
description: Folder structure and feature layout conventions for the PanPal Next.js app.
stack: nextjs, react, typescript
loaded_when: Creating new routes, API routes, modules, widgets, types, or shared utilities.
---

# Project Structure

## High-Level Layout

```text
src/
  app/       — Next.js routes, layouts, pages, and API route handlers
  modules/   — product-level feature modules and views
  widgets/   — reusable UI primitives and controls
  lib/       — service clients, stores, helpers, and shared utilities
  hooks/     — reusable hooks
  types/     — shared TypeScript types
public/      — static assets
```

## Module Layout

Each module under `src/modules/` follows this structure:

```text
src/modules/<Module>/
  views/           — page-level components rendered by routes
  widgets/         — UI components specific to this module
    <WidgetName>/
      index.tsx    — widget entry file
  utils/           — module-specific helpers, constants, schemas
```

## Widget Placement

- **Shared widgets** (`src/widgets/`) — reusable across 2+ modules (Button, Card, StatusBadge, ScoreDisplay).
- **Module widgets** (`src/modules/<Module>/widgets/`) — used only within that module (GalleryCard, MediaCard, MediaUploader).
- Promote a module widget to shared only when a second module needs it.

## Placement Rules

- Put route UI and route handlers under `src/app`.
- Put product workflows under `src/modules`.
- Put reusable UI building blocks under `src/widgets`.
- Put module-specific widgets under `src/modules/<Module>/widgets/<WidgetName>/index.tsx`.
- Put shared service clients, stores, query/mutation helpers, and utility functions under `src/lib`.
- Put shared data contracts under `src/types`.
- Keep feature-specific helpers, constants, and views inside the feature module.

## Hard Rules

- One component per file. Extract sub-components into separate files in the same widget/module folder.
- Keep new files near the feature they support.
- Do not create cross-cutting abstractions until at least two concrete call sites need them.
- Do not duplicate types. Move shared contracts to `src/types`.
- Keep route handlers thin: parse, validate, authorize, call shared logic, return response.
- Avoid large mixed-concern files. Split when a file contains multiple components, constants, helpers, and data transformation logic.
- Services live under `src/lib/services/`, not a top-level `src/services/`.
- TanStack hooks grouped by domain: `src/hooks/queriesMutations/<domain>/use-<domain>-queries.ts` and `use-<domain>-mutations.ts`.
- Query key constants live in `src/hooks/queriesMutations/<domain>/constants.ts`.
- Auth0 client SDK: use `@auth0/nextjs-auth0/client` in client components, never `@auth0/nextjs-auth0`.
- Auth0 middleware: `src/proxy.ts` is the Auth0 middleware entry point (not `middleware.ts`).
- Outbound HTTP uses `src/lib/httpClient`. Raw `fetch` is only allowed inside that folder.

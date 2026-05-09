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

## Placement Rules

- Put route UI and route handlers under `src/app`.
- Put product workflows under `src/modules`.
- Put reusable UI building blocks under `src/widgets`.
- Put shared service clients, stores, query/mutation helpers, and utility functions under `src/lib`.
- Put shared data contracts under `src/types`.
- Keep feature-specific helpers, constants, and views inside the feature module.

## Hard Rules

- Keep new files near the feature they support.
- Do not create cross-cutting abstractions until at least two concrete call sites need them.
- Do not duplicate types. Move shared contracts to `src/types`.
- Keep route handlers thin: parse, validate, authorize, call shared logic, return response.
- Avoid large mixed-concern files. Split when a file contains multiple components, constants, helpers, and data transformation logic.

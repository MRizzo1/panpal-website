---
name: panpal-frontend
description: Skill awareness index for PanPal website. Load at session start to know which focused skills apply.
---

# PanPal Frontend — Skill Index

Project skills for PanPal website. Each one is the rules for its domain. Load a skill only when the work touches that domain.

Source of truth: `stack.md` for product and stack decisions. If a convention here conflicts with `stack.md`, `stack.md` wins — update the relevant skill.

## Project Identity

- **Product:** PanPal — AI-powered cooking helper.
- **Stack:** Next.js App Router, TypeScript, React, Tailwind CSS, Radix, Auth0, TanStack Query, Zustand, Zod.
- **User flow:** authenticate → upload food/cooking media → review AI analysis → revisit in gallery.
- **Tone:** practical, calm, visual, trustworthy.

## Key Routes

| Route        | Module           | Purpose               |
| ------------ | ---------------- | --------------------- |
| `/`          | —                | Landing / redirect    |
| `/login`     | `Auth`           | Auth0 login flow      |
| `/dashboard` | `Dashboard`      | Authenticated home    |
| `/gallery`   | `Gallery`        | Browse uploaded media |
| `/analysis`  | `AnalysisDetail` | AI analysis results   |

## Module Structure

```
src/app/          — pages, layouts, API routes (Next.js App Router)
src/modules/      — feature-level modules
  <Module>/
    views/        — page-level components
    widgets/      — module-specific widgets (e.g. GalleryCard, MediaCard)
    utils/        — module-specific helpers, constants, schemas
src/widgets/      — shared UI components (Button, Card, StatusBadge, ScoreDisplay, etc.)
src/components/   — app-level wrappers (Providers)
src/hooks/        — shared hooks (use-auth-guard, use-mobile) + queriesMutations/
src/lib/          — shared clients, stores, helpers, services (auth0, httpClient, stores, services, validator)
src/types/        — shared TypeScript types (Auth, Fetch, Layout, Media, QueryMutations)
src/styles/       — global styles
src/proxy.ts      — Auth0 middleware entry point
```

## Context-to-Skill Mapping

| Context                                            | Skill to load        | Trigger                                       |
| -------------------------------------------------- | -------------------- | --------------------------------------------- |
| Creating features, modules, or reorganizing layout | `project-structure`  | Folder structure or module layout             |
| Writing React components or data fetching          | `component-patterns` | `.tsx` components, TanStack Query hooks       |
| Working with state, hooks, Zustand, or services    | `state-and-services` | Zustand slices, custom hooks, `services/*.ts` |
| Adding or choosing UI components                   | `component-library`  | Importing a component or deciding its source  |
| Creating or renaming files, components, types      | `naming-conventions` | File, folder, or symbol creation/rename       |
| Writing or modifying styles                        | `styling-tailwind`   | Tailwind classes or style changes             |
| Writing any `.tsx`/`.ts` code                      | `code-style`         | Always active — every source file             |
| Preparing a PR or reviewing code                   | `review-checklist`   | Before opening a PR or reviewing              |
| Writing tests when asked                           | `test-automation`    | **No tests unless the user asks**             |

## Integration Points

- **Auth0:** `src/lib/auth0/` — session handling, login/logout, protected routes.
- **API routes:** `src/app/api/` — Next.js route handlers for backend communication.
- **HTTP client:** `src/lib/httpClient/` — required HTTP client; do not call `fetch` in routes or services.
- **State:** `src/lib/stores/` — Zustand stores for client state.
- **Validation:** `src/lib/validator/` — Zod schemas at boundaries.

## PanPal-Specific Concerns

- **AI output must be assistive, not authoritative.** Frame analysis as suggestions. Include food safety caveats where relevant.
- **Upload validation** — always check file size and type before accepting media.
- **Auth ownership** — verify user owns the resource before displaying or modifying.
- **TBD decisions in `stack.md`** — database, media storage, AI provider, test strategy, deployment are unresolved. Check before planning features that depend on them.

## Skill Inventory

```
.claude/skills/
  panpal-frontend/     — this index (skill awareness)
  project-structure/   — folder structure, module layout, file placement
  component-patterns/  — component structure, TanStack Query, reuse
  component-library/   — widget sourcing priority
  state-and-services/  — Zustand, hooks, service patterns
  naming-conventions/  — file/folder/component naming
  styling-tailwind/    — Tailwind CSS conventions
  code-style/          — import order, error handling, TypeScript
  review-checklist/    — PR checklist, common issues
  test-automation/     — testing standards; do not add tests unless asked
  git-practices/       — branch, commit, PR conventions
```

## Loading Rules

- **Always active:** `code-style`.
- **Load by context:** the mapping table above.
- **PR gate:** always load `review-checklist` before finalizing a PR.
- **This index doesn't replace the skills.** Conventions live in each focused skill.

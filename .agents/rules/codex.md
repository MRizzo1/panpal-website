# Codex Rules for PanPal

These rules adapt the deliberate workflow from `ovargas/virtual-team` to this project. Use the structure, quality gates, and role separation, but keep the content specific to PanPal.

## Product Context

PanPal is an AI-powered cooking helper. The app should feel useful in a kitchen context: direct, calm, visual, and focused on helping users understand food, ingredients, and cooking options.

When implementing features, prefer behavior that supports:

- Uploading and reviewing food or cooking media.
- AI-assisted analysis of ingredients, dishes, and preparation context.
- Clear next steps for users, such as saving, retrying, viewing analysis, or returning to their gallery.
- Trustworthy handling of uncertain AI output.

## Current Stack

- Framework: Next.js App Router.
- Language: TypeScript.
- UI: React, Tailwind CSS, Radix primitives, lucide-react icons.
- State/data: Zustand and TanStack Query.
- Auth: Auth0 via `@auth0/nextjs-auth0`.
- Validation: Zod.
- Formatting/linting: Prettier and ESLint.

Use existing local patterns before introducing new abstractions.

## Workflow

Use this pipeline for meaningful product or code changes:

1. **Spec:** Capture the user need, acceptance criteria, and non-goals. Put longer specs in `docs/features/`.
2. **Contracts/Shape:** Identify API payloads, component props, data types, and validation rules before implementation.
3. **Plan:** Find existing patterns, define file-level changes, and call out risks or unresolved decisions.
4. **Implement:** Make focused code changes. Use TDD when the behavior is testable and the codebase has a practical test path.
5. **Review:** Check the diff for regressions, security issues, product fit, and missing states.
6. **Validate:** Compare the final behavior against the spec and run the narrowest relevant checks.

For small edits, compress these steps mentally, but still verify the outcome before finishing.

## Agent Roles

Roles are defined in `AGENTS.md`. Treat them as personas and responsibility sets inside the virtual team, not as skills, commands, or executable tools.

Claude-specific agents, commands, and skills live under `.claude/`.

## Project Structure

- `src/app`: routes, API routes, and app-level files.
- `src/modules`: feature modules and composed views.
- `src/widgets`: reusable UI primitives and controls.
- `src/lib`: service clients, helpers, stores, and shared utilities.
- `src/types`: shared TypeScript types.
- `public`: static assets.

Keep new files near the feature they support. Use `widgets` for reusable UI building blocks and `modules` for product-level flows.

Project guidance lives outside `src`:

- `stack.md`: source of truth for current technical choices.
- `AGENTS.md`: virtual team roles and top-level Codex project instructions.
- `.agents/rules`: Codex-specific rules.
- `.claude`: Claude-specific agents, commands, and skills.
- `docs/features`: feature specs.
- `docs/plans`: implementation plans.
- `docs/decisions`: decision records for non-obvious choices.
- `docs/knowledge`: durable lessons and recurring patterns.

## Engineering Rules

- Preserve existing user changes. Do not revert unrelated edits.
- Prefer small, focused changes over broad refactors.
- Keep TypeScript strict and explicit at API boundaries.
- Use `src/lib/httpClient` for all outbound HTTP in routes, services, hooks, and components. Do not call `fetch(` outside `src/lib/httpClient/**`. Reuse query/mutation helpers, Auth0 utilities, and shared types.
- Do not duplicate type definitions. Add or extend files under `src/types` when a type is shared.
- Keep client/server boundaries clear in Next.js. Add `"use client"` only where browser APIs, hooks, or interactive state require it.
- Validate external input in API routes. Prefer Zod where request shape matters.
- Return predictable API responses using existing response conventions.
- Do not add new dependencies unless they solve a concrete problem better than local code.

## UI Rules

- Build the real app surface, not marketing pages, unless explicitly asked.
- Keep cooking workflows visual and efficient. Prioritize scan-friendly layouts for uploads, gallery items, and analysis results.
- Use lucide-react icons for actions when available.
- Use stable dimensions for upload cards, media previews, sidebars, buttons, and repeated item grids to avoid layout shifts.
- Keep text concise. Avoid instructional copy that describes obvious UI behavior.
- Make empty, loading, error, and retry states practical and specific.
- Do not let text overflow buttons, cards, nav items, or mobile layouts.
- Avoid decorative gradients, bokeh, and ornamental cards unless they serve the product experience.

## AI Cooking Helper Rules

- Treat AI analysis as assistive, not authoritative.
- Show uncertainty clearly when analysis confidence is limited.
- Avoid implying food safety, allergy, nutrition, or medical certainty unless supported by explicit data and appropriate disclaimers.
- Prefer user-controllable actions: re-analyze, edit details, delete media, view original upload, or save useful results.
- For cooking recommendations, favor practical constraints such as ingredients, time, skill level, dietary preferences, and kitchen equipment.

## Verification

Before finishing code changes, run the narrowest relevant checks:

- `npm run lint` for TypeScript/React changes when feasible.
- `npm run build` for route, server component, API, or configuration changes when feasible.
- Manual browser verification for meaningful UI changes.

If a check cannot run because dependencies or environment variables are missing, report that clearly.

## Session Handoff

When work is incomplete or context matters for the next session, update or create a short note in `docs/knowledge/` with:

- What changed.
- What is still pending.
- Commands/checks already run.
- Any blockers, environment requirements, or decisions needed.

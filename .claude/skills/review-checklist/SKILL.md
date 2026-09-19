---
name: review-checklist
description: Review checklist for PanPal code, UI, API, auth, and AI cooking-helper behavior.
stack: nextjs, react, typescript
loaded_when: Preparing a PR, reviewing code, or checking completed work.
---

# Review Checklist

Walk every changed file. Confirm the relevant items:

## Code

- No `any`.
- Boundary inputs and outputs are typed.
- Imports follow the project order.
- Shared types live in `src/types`.
- Feature constants/helpers are extracted when they grow beyond trivial local use.
- No unrelated refactors.

## React And UI

- Existing widgets are reused before creating new components.
- Loading, empty, error, retry, and success states are handled where relevant.
- Text does not overflow on mobile or desktop.
- Interactive controls are accessible and have clear labels.
- lucide-react icons are used for action icons when available.
- No raw controls when a local widget exists.

## Data And State

- TanStack Query handles server data.
- Zustand handles cross-component client state only.
- Local state stays local.
- Query keys are stable and scoped.
- Mutations update or invalidate relevant data.

## API And Security

- Protected routes and API handlers check auth.
- User-owned media and analysis data cannot be accessed cross-user.
- Upload inputs are validated for type, size, and expected shape when relevant.
- Errors do not expose secrets, tokens, provider internals, or stack traces.
- Environment variables are not exposed client-side unless intended.
- New `fetch(` outside `src/lib/httpClient/**` is a Must Fix.

## AI Cooking Helper

- AI output is framed as assistive.
- Uncertainty is visible when confidence is limited.
- Food safety, allergy, nutrition, and medical-adjacent claims are not overstated.
- Users have practical next actions such as retry, edit, delete, save, or return to gallery.

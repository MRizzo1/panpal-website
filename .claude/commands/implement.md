---
name: implement
description: Execute a PanPal plan phase by phase, following project skills and verifying at each phase.
---

# Implement

Execute a plan phase by phase. Load matching skills before writing code, verify at each phase, do not improvise beyond the plan.

This command writes code. `/plan` produces the plan. Do not start without a plan (or a task small enough the user explicitly skipped planning).

## Invocation

- `/implement` — implement the plan just produced in this session, or ask for the plan.
- `/implement <plan path or task>` — implement that plan or task.
- `/implement --phase=N` — resume from a specific phase.

## Process

### Phase 0: Setup

1. Read the `/plan` output or the plan file. No plan and non-trivial task → run `/plan` first.
2. Load skills from `.claude/skills/` **before writing code**. Only what this work needs:
    - Always: `code-style`, `naming-conventions`, `project-structure`.
    - `.tsx` / UI: `component-patterns`, `component-library`.
    - Tailwind/styling: `styling-tailwind`.
    - Store / hooks / services: `state-and-services`.
    - If user asked for tests: `test-automation`.
3. Find closest existing pattern and read every file you will modify.
4. Present overview:

```
**Implementing:** [name]
**Plan:** [path or session plan]
**Starting at:** Phase [N]
```

---

### Phase 1: Types & Contracts

- Types in dedicated type files or co-located with their module.
- Zod schemas at API boundaries.
- No `any`.
- **Verify:** `pnpm exec tsc --noEmit`. Lint only changed files.

---

### Phase 2: Services & Hooks

- TanStack Query for server state. Query keys include every discriminator.
- Zustand for client state. No new React Context.
- API route handlers: narrow, validated input, predictable responses.
- **Verify:** `pnpm lint` on changed files only.

---

### Phase 3: Components & UI

- One component per file.
- Radix primitives over raw HTML elements.
- Tailwind utility classes, no inline styles.
- Loading, error, and empty states for async UI.
- **Verify:** `pnpm lint` and `pnpm exec tsc --noEmit`.

---

### Phase 4: Integration & Wiring

- Wire into routes/layouts only if the plan says so.
- Auth changes must keep middleware, route guards, and nav aligned.
- **Verify:** affected flow typechecks. For UI, exercise in browser when possible.

---

### Phase 5: Cleanup & Self-Review

1. `pnpm lint` — changed files only.
2. `pnpm exec tsc --noEmit`.
3. If tests were added: `pnpm test` for those files.
4. Load `review-checklist` and walk every **changed** file. Do not flag files the plan did not touch.

Final gate:

- [ ] No `any`
- [ ] No raw HTML form controls (use Radix)
- [ ] No new React Context (use Zustand)
- [ ] TypeScript clean
- [ ] Lint clean on changed files

## Lint Scope

**Only lint what the plan changed.** Leave every other file alone. Do not run full-repo lint to "clean the module" while implementing. Do not fix lint in unrelated files.

## Tests

- **Do not add** test files unless the user asked.
- When asked, follow `test-automation` skill layout.

## After All Phases

```
## Implementation Complete

### Files Created
- [path] — [description]

### Files Modified
- [path] — [what changed]

### Verification
- TypeScript: pass/fail
- Lint (changed files): pass/fail
- Review checklist: pass/fail

### Follow-up
- [deferred items]
```

**Next:** `/review` on the local diff, then `/pr`.

## Guidelines

1. **The plan is the source of truth.** No extra features, drive-by refactors, or added error handling.
2. **Skills before code.** Load the skill for the current phase.
3. **Stay in the diff.** Do not fix bugs in files the plan does not name.
4. **Verify at every phase.** Failed verification stops progress.
5. **YAGNI.** If you need "and" in the change, split it.

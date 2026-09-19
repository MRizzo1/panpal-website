---
name: plan
description: Plan a PanPal feature or task — identify files, patterns, and implementation steps. Supports tiered depth.
---

# Plan

Plan implementation work for PanPal. Analyze what needs to be built, find existing patterns, produce a step-by-step plan.

This command produces a PLAN, not code. After approval, run `/implement`.

## Invocation

- `/plan Add upload progress indicator` — plan a feature (standard tier).
- `/plan --quick Fix the nav highlight` — inline plan, no doc artifact.
- `/plan --deep Multi-service auth flow` — full pipeline with arch gate and risk analysis.
- `/plan` — interactive, asks what to plan.

## Tiers

| Tier        | When                                              | Output                                                       |
| ----------- | ------------------------------------------------- | ------------------------------------------------------------ |
| `--quick`   | Bug fixes, small changes, < 3 files               | Inline plan in conversation. No doc.                         |
| _(default)_ | Features touching 3+ files, new routes/components | Single plan doc in `docs/plans/`.                            |
| `--deep`    | Multi-service, architecture changes, unknowns     | Full plan doc with arch gate, pattern analysis, risk matrix. |

## Process

### Step 1: Understand the Request

1. Parse description of what needs to be built or changed.
2. Ask clarifying questions if scope is ambiguous (max 2 questions).
3. Determine tier: explicit flag wins, else auto-detect from scope.

### Step 2: Research

1. **Load relevant skills** from `.claude/skills/`:
    - `project-structure` — where files go.
    - `naming-conventions` — how to name files and symbols.
    - `code-style` — code conventions.
    - UI work: `component-patterns`, `component-library`, `styling-tailwind`.
    - State/API: `state-and-services`.
2. **Find existing patterns** — search for similar features in codebase.
3. **Identify affected files** — what exists that needs modification, what's new.

### Step 3: Architecture Gate (standard and deep only)

1. Read `stack.md` — check TBD decisions.
2. If the work depends on a TBD item, **STOP:**
    ```
    This feature depends on: [TBD decision]
    Resolve it first: create a decision record in docs/decisions/
    ```

### Step 4: Produce the Plan

**Quick tier** — inline in conversation:

```
## Plan: [Title]

**Scope:** [one sentence]
**Pattern:** [existing feature to follow]

### Files
- `path/to/file.ext` — [create | modify] — [what]

### Steps
1. [Step]
2. [Step]

### Verify
- [How to confirm it works]
```

**Standard tier** — write to `docs/plans/YYYY-MM-DD-description.md`:

```markdown
---
date: YYYY-MM-DD
feature: [description]
status: draft
---

# Plan: [Title]

## Goal

[1-2 sentences.]

## Acceptance Criteria

[Derived from description.]

## Existing Patterns to Follow

[File:line references to similar implementations.]

## Implementation Phases

### Phase 1: [Name]

**Files:**

- `path/to/file.ext` — [create | modify] — [what changes]

**Steps:**

1. [Concrete step]

**Verification:**

- [How to verify]

### Phase 2: [Name]

...

## Risks

- [Risk] — [mitigation]
```

**Deep tier** — same as standard, plus:

- Architecture Decisions section (key choices and why).
- Data Contracts section (TypeScript types, API shapes, Zod schemas).
- Testing Strategy section.
- Open Questions section.
- Non-Goals section.

### Step 5: Validate

Before presenting:

- Does it follow `project-structure` for file placement?
- Does it use Zustand (not new Context) for new state?
- Are file references concrete paths, not vague descriptions?
- Is every acceptance criterion covered by a phase/step?

## Guidelines

1. **Plans are scoped** — one feature or fix per plan.
2. **File references are concrete** — `src/modules/upload/UploadForm.tsx:42`, not "the upload component".
3. **Phases are independently verifiable** — each has a verification step.
4. **TBD decisions block planning** (standard/deep) — don't plan around unresolved architecture.
5. **YAGNI.** Keep plans minimal.
6. **No implementation** — plan only. Execution is `/implement`.

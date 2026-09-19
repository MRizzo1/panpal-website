---
name: review
description: Review a PanPal diff against conventions, correctness, and the common-issues checklist.
---

# Review

Review code for PanPal. Check correctness, security, consistency with project conventions, and common issues. **Report only — do NOT auto-fix.**

## Invocation

- `/review` — review all staged and unstaged local changes.
- `/review --staged` — review only staged changes.
- `/review --branch` — review diff against `main` (default base branch).
- `/review --branch=<name>` — review diff against a specific base branch.
- `/review path/to/file.ext` — review a specific file.

## Process

### Step 1: Gather Changes

Run the appropriate git command based on invocation. Read all changed files fully — not just diff hunks.

### Step 2: Load Project Skills

Read relevant `.claude/skills/` files:

- Always: `code-style`, `review-checklist`.
- If `.tsx` files changed: `component-patterns`, `component-library`.
- If styling changed: `styling-tailwind`.
- If store/service files changed: `state-and-services`.
- If new files created: `project-structure`, `naming-conventions`.

For branch diffs, focus on lines actually changed — do not flag pre-existing issues outside the diff.

### Step 3: Review Against Checklist

For each changed file, run the full checklist from `review-checklist/SKILL.md`.

### Step 4: Check Common Issues

- **Unused imports** or dead variables left behind.
- **`console.log`** statements not cleaned up.
- **Hardcoded values** that should be constants or env vars.
- **Missing error boundaries** or error states on async UI.
- **Missing loading states** — components that fetch but show nothing while loading.
- **Raw HTML elements** — `<button>`, `<input>` instead of Radix primitives.
- **New React Context** instead of Zustand slice.
- **`any` types** — no `any`, no `unknown` double-casts.
- **Missing Zod validation** at API route boundaries.
- **Auth assumptions** — user ownership not checked, Auth0 session handling wrong.
- **Upload validation** — missing size/type checks on file uploads.
- **AI output framing** — presented as authoritative instead of assistive. Food safety caveats missing.
- **Inline styles** — should use Tailwind utilities.
- **Missing mobile responsiveness** — fixed widths, no responsive breakpoints.
- **Orphaned code** — removed feature's types, constants, or helpers left behind.
- **Missing key prop** on mapped JSX elements.
- **Unhandled promise rejections** in async handlers.

### Step 5: Present Findings

```
## Review Summary

**Source:** [local changes | staged | branch diff vs <base>]
**Files reviewed:** [count]
**Verdict:** [LGTM | Changes Requested | Blocking Issues]

### Issues

**Must fix:**
- `file:line` — [Issue]. Convention: [which skill/rule it violates].

**Should fix:**
- `file:line` — [Issue].

**Nit:**
- `file:line` — [Suggestion].

### What looks good
- [Positive observations — reinforce good patterns]
```

## Guidelines

1. **Severity order** — blockers first.
2. **File references** — `src/modules/upload/UploadForm.tsx:42`.
3. **Reference the convention** for every issue.
4. **Focus on the diff** — do not flag pre-existing issues in untouched code.
5. **Report only** — do NOT auto-fix.
6. **Note what's good** — reinforce patterns worth repeating.

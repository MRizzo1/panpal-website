---
name: debug
description: Investigate a PanPal bug by reproducing, tracing, finding root cause, and documenting.
---

# Debug

Investigate a bug. Reproduce, trace, find root cause, document evidence.

## Invocation

- `/debug Users see blank gallery after uploading` — start from a symptom.
- `/debug BUG-012` — resume investigation of a documented bug.
- `/debug` — interactive, asks what's broken.

## Required Skills

Load: `code-style`, `project-structure`, `state-and-services`.

## Process

### Phase 1: Reproduce

1. Parse the symptom — identify affected route, component, API handler, store.
2. Determine reproduction steps.
3. Check if environment-dependent (dev vs. production, auth state, data state).
4. Confirm: reproducible / intermittent / cannot reproduce.

### Phase 2: Trace

1. Start from user-visible entry point (page, component, API call).
2. Trace imports, state owners, API boundaries, shared helpers.
3. Identify **last correct place** and **first wrong place** in the flow.
4. Check whether same pattern works elsewhere.
5. Read related files in full.

### Phase 3: Root Cause

1. Identify root cause with file:line references.
2. Classify: code bug, state issue, race condition, data problem, configuration error.
3. Assess impact: which other flows/components affected?
4. Assess regression risk.

### Phase 4: Document

Write bug report to `docs/knowledge/BUG-###-YYYYMMDD-HHMM-developer.md`:

```markdown
---
id: BUG-###-YYYYMMDD-HHMM-developer
date: YYYY-MM-DD
status: identified
severity: [critical | high | medium | low]
affected: [routes/components/flows]
---

# Bug: [Short description]

## Symptom

## Root Cause

## Evidence

## Impact

## Suggested Fix

## Regression Risk

## Verification
```

## Output

```
**Root cause:** [one sentence]
**Evidence:** [file:line references]
**Impact:** [scope]
**Suggested fix:** [approach]
**Regression risk:** [assessment]
**Verification:** [how to confirm]
```

## Guidelines

1. **Do not fix** unless explicitly asked — investigate only.
2. **Trace the full path** — don't stop at the first suspect.
3. **Separate observation from inference.**
4. **Check for similar patterns** — systemic or isolated?
5. **Document with file:line references.**

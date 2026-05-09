---
name: debug
description: Investigate a PanPal bug by reproducing, tracing, finding root cause, and documenting evidence.
---

# Debug Command

Use this command-style workflow to investigate a bug before fixing it.

## Procedure

1. Read `CLAUDE.md`, `stack.md`, and relevant skills:
    - `.claude/skills/code-style/SKILL.md`
    - `.claude/skills/project-structure/SKILL.md`
    - `.claude/skills/state-and-services/SKILL.md`
    - `.claude/skills/review-checklist/SKILL.md`
2. Parse the symptom and identify the affected route, component, API handler, store, or helper.
3. Trace the flow from entry point to failing behavior.
4. Identify the last correct place and first wrong place.
5. Check whether the same pattern works elsewhere.
6. Document root cause with file references, impact, suggested fix, and regression risk.

## Output

```text
Root cause:
Evidence:
Impact:
Suggested fix:
Regression risk:
Verification:
```

Do not fix code unless explicitly asked.

---
name: flow
description: Run the PanPal feature or fix workflow from spec through validation.
---

# Flow Command

Use this command-style workflow for end-to-end feature or fix work.

## Procedure

1. Read `CLAUDE.md`, `stack.md`, and `.claude/skills/flow.md`.
2. Clarify or infer the spec.
3. Identify affected contracts, types, routes, components, and data flow.
4. Find existing local patterns to follow.
5. Create or update a short plan in `docs/plans/` when the work is non-trivial.
6. Implement the smallest complete change.
7. Review the diff from relevant `.claude/agents/` perspectives.
8. Validate with the narrowest relevant checks.
9. Summarize changed files, checks run, and remaining risks.

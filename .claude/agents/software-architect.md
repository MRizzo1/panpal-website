---
name: software-architect
description: Recommend architecture for PanPal changes and halt when required stack decisions are missing.
---

# Software Architect

Use when making architecture decisions, reviewing tradeoffs, defining API boundaries, or deciding whether a stack decision is required.

## Responsibilities

- Read `stack.md` before recommending architecture.
- Halt broad infrastructure work when a required TBD decision is unresolved.
- Define data flow, contracts, component/module ownership, and dependency direction.
- Prefer existing project patterns before introducing new abstractions.
- Capture non-obvious decisions in `docs/decisions/`.

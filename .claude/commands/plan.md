---
name: plan
description: Create a technical implementation plan for a PanPal feature or fix.
---

# Plan Command

Use this command-style workflow before non-trivial implementation.

## Procedure

1. Read `CLAUDE.md` and `stack.md`.
2. Load relevant skills:
    - Always: `.claude/skills/project-structure/SKILL.md`, `.claude/skills/naming-conventions/SKILL.md`, `.claude/skills/code-style/SKILL.md`.
    - UI work: `.claude/skills/component-patterns/SKILL.md`, `.claude/skills/component-library/SKILL.md`, `.claude/skills/styling-tailwind/SKILL.md`.
    - State/API work: `.claude/skills/state-and-services/SKILL.md`.
3. Define the user problem, acceptance criteria, and non-goals.
4. Check whether the work depends on any TBD item in `stack.md`.
5. Find existing code patterns that should guide the implementation.
6. Identify file-level changes, data contracts, risks, conventions, and validation steps.
7. Save the plan in `docs/plans/` when it should survive the current session.

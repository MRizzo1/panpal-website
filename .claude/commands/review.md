---
name: review
description: Review a PanPal diff or proposed change.
---

# Review Command

Use this command-style workflow to review a diff or proposed change.

## Procedure

1. Review behavior against the original request or feature spec.
2. Load relevant skills:
    - Always: `.claude/skills/code-style/SKILL.md`, `.claude/skills/review-checklist/SKILL.md`.
    - New files: `.claude/skills/project-structure/SKILL.md`, `.claude/skills/naming-conventions/SKILL.md`.
    - UI changes: `.claude/skills/component-patterns/SKILL.md`, `.claude/skills/component-library/SKILL.md`, `.claude/skills/styling-tailwind/SKILL.md`.
    - State/API changes: `.claude/skills/state-and-services/SKILL.md`.
3. Check repo conventions and existing patterns.
4. Check auth, upload, API, media, AI safety, and user-data risks when relevant.
5. Look for missing loading, empty, error, retry, and mobile states for UI work.
6. Lead with findings ordered by severity and include file references.
7. Note verification gaps separately from confirmed issues.

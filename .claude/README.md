# PanPal Claude Virtual Team

This folder contains Claude-specific virtual-team support for PanPal.

## Structure

- `agents/`: personas and responsibilities.
- `commands/`: manual command-style workflows.
- `skills/`: reusable procedures.

Use plain filenames and command names in this project; avoid legacy command prefixes.

## Standards Skills

Load these skills when relevant:

- `skills/code-style/SKILL.md`
- `skills/naming-conventions/SKILL.md`
- `skills/project-structure/SKILL.md`
- `skills/component-patterns/SKILL.md`
- `skills/component-library/SKILL.md`
- `skills/state-and-services/SKILL.md`
- `skills/review-checklist/SKILL.md`
- `skills/styling-tailwind/SKILL.md`

## Default Flow

Use the flow skill for meaningful product or code changes:

```text
spec -> contracts/shape -> plan -> implement -> review -> validate
```

## Record IDs

Bug and implementation records use:

```text
TYPE-###-YYYYMMDD-HHMM-developer
```

Use `BUG` for bug records and `IMP` for implementation records. Numeric IDs are scoped by type.

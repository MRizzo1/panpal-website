---
name: bug
description: Create or refine a PanPal bug record using the project ID convention.
---

# Bug Command

Use this command-style workflow to create or refine a bug record.

## ID Procedure

Bug IDs must use:

```text
BUG-###-YYYYMMDD-HHMM-developer
```

To create a new ID:

1. Scan existing bug records in `docs/features/`, `docs/plans/`, `docs/knowledge/`, and `docs/decisions/` for `BUG-###-`.
2. Find the highest existing `BUG` numeric ID.
3. Increment it by one and left-pad to three digits.
4. Get local time as `YYYYMMDD-HHMM`.
5. Get developer from `git user.name`.
6. Normalize developer to lowercase kebab-case by replacing spaces and unsupported characters with hyphens.

Example:

```text
BUG-001-20260508-1430-mariangela
```

## Procedure

1. Capture observed behavior, expected behavior, reproduction steps, environment, and impact.
2. Assign the bug ID using the ID procedure.
3. Save durable bug documentation under `docs/features/` when the bug is non-trivial.
4. Trace likely affected code before proposing a fix.
5. Define validation steps that prove the bug is fixed.

---
name: implementation
description: Create or refine a PanPal implementation record using the project ID convention.
---

# Implementation Command

Use this command-style workflow to create or refine an implementation record.

## ID Procedure

Implementation IDs must use:

```text
IMP-###-YYYYMMDD-HHMM-developer
```

To create a new ID:

1. Scan existing implementation records in `docs/features/`, `docs/plans/`, `docs/knowledge/`, and `docs/decisions/` for `IMP-###-`.
2. Find the highest existing `IMP` numeric ID.
3. Increment it by one and left-pad to three digits.
4. Get local time as `YYYYMMDD-HHMM`.
5. Get developer from `git user.name`.
6. Normalize developer to lowercase kebab-case by replacing spaces and unsupported characters with hyphens.

Example:

```text
IMP-001-20260508-1430-mariangela
```

## Procedure

1. Capture the implementation goal, acceptance criteria, affected areas, and non-goals.
2. Assign the implementation ID using the ID procedure.
3. Save durable implementation planning under `docs/plans/` when the work is non-trivial.
4. Identify contracts, data flow, UI states, risks, and verification steps.
5. Validate against the original goal before marking complete.

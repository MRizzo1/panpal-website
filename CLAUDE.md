# Claude Project Instructions

This repository is PanPal, an AI-powered cooking helper. Treat the product as a practical kitchen assistant: it should help users upload or review food-related media, understand ingredients, and move toward useful cooking decisions with clear, trustworthy UI.

This setup follows the `ovargas/virtual-team` style with project-specific names: Claude agents, commands, and skills all live under `.claude/`, and command or skill filenames use plain names without legacy prefixes.

## Source Of Truth

Read these files before meaningful changes:

- [stack.md](stack.md) — product, stack, conventions, and unresolved decisions.
- [.claude/README.md](.claude/README.md) — Claude virtual-team structure.
- [.claude/skills/flow.md](.claude/skills/flow.md) — default workflow procedure.
- [.claude/skills/code-style/SKILL.md](.claude/skills/code-style/SKILL.md) — code conventions.
- [.claude/skills/review-checklist/SKILL.md](.claude/skills/review-checklist/SKILL.md) — review standards.

## Local Structure

```text
CLAUDE.md           — Claude entrypoint and top-level project instructions.
.claude/            — Claude virtual-team files.
.claude/agents/     — Personas and responsibilities.
.claude/commands/   — Manual command-style workflows.
.claude/skills/     — Reusable procedures.
docs/features/      — Feature specs and acceptance criteria.
docs/plans/         — Implementation plans.
docs/decisions/     — Architecture/product decision records.
docs/knowledge/     — Reusable lessons, patterns, and known issues.
```

## Roles

Roles are personas and responsibilities inside the virtual team. They are not skills, commands, or executable tools. The detailed role prompts live in `.claude/agents/`.

- Product Owner — evaluate user value, MVP scope, and cooking-helper fit.
- Tech Lead — coordinate implementation steps, repo conventions, and risks.
- Software Architect — define architecture, contracts, tradeoffs, and decision gates.
- Pattern Finder — find existing local patterns before new work.
- Security Reviewer — review auth, uploads, API, user data, secrets, and AI safety.
- Codebase Analyzer — trace behavior, data flow, and bug causes.

## Working Pipeline

For non-trivial work, prefer this sequence:

```text
spec -> contracts/shape -> plan -> implement -> review -> validate
```

Keep each stage lightweight when the change is small, but do not skip the intent: clarify requirements, identify affected contracts, plan around existing patterns, implement narrowly, review the diff, and verify against the original request.

## Standards

Claude commands should load relevant skills from `.claude/skills/` before planning, implementing, or reviewing:

- Code: `code-style`, `naming-conventions`, `project-structure`.
- UI: `component-patterns`, `component-library`, `styling-tailwind`.
- Data: `state-and-services`.
- Review: `review-checklist`.

## Record IDs

Bug and implementation records must use this ID format:

```text
TYPE-###-YYYYMMDD-HHMM-developer
```

Rules:

- `TYPE` is `BUG` or `IMP`.
- `###` is the next ascending numeric ID for that type.
- `YYYYMMDD-HHMM` is local creation time.
- `developer` is normalized from `git user.name`.
- Spaces and unsupported characters become hyphens.
- Example: `BUG-001-20260508-1430-mariangela`.

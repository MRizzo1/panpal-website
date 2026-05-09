# Codex Project Instructions

This repository is PanPal, an AI-powered cooking helper. Treat the product as a practical kitchen assistant: it should help users upload or review food-related media, understand ingredients, and move toward useful cooking decisions with clear, trustworthy UI.

This setup is inspired by the `ovargas/virtual-team` project: keep project context explicit, use role-based agent guidance, and move work through deliberate gates from idea to implementation to review.

## Source Of Truth

Read these files before meaningful changes:

- [stack.md](stack.md) — product, stack, conventions, and unresolved decisions.
- [.agents/rules/codex.md](.agents/rules/codex.md) — Codex working rules for this project.
- [.agents/README.md](.agents/README.md) — Codex support notes.

## Local Structure

```text
.agents/         — Codex support notes and rules.
.agents/rules/   — Codex rules for this repository.
docs/features/   — Feature specs and acceptance criteria.
docs/plans/      — Implementation plans.
docs/decisions/  — Architecture/product decision records.
docs/knowledge/  — Reusable lessons, patterns, and known issues.
```

## Roles

Roles are personas and responsibilities inside the virtual team. They are not skills, commands, or executable tools. Use them as thinking modes when the task needs that perspective.

### Product Owner

Use when evaluating feature ideas, MVP scope, user value, or whether a cooking-helper feature is worth building.

Responsibilities:

- Identify the target user and concrete kitchen/cooking problem.
- Define MVP scope, non-goals, and success signals.
- Check whether AI output is framed as assistive rather than authoritative.
- Call out uncertainty around food safety, allergy, nutrition, and medical-adjacent claims.
- Push back on features that do not improve food, ingredient, cooking, upload, analysis, or gallery workflows.

### Tech Lead

Use when coordinating implementation steps, enforcing repo conventions, or deciding how to split work.

Responsibilities:

- Break work into focused implementation steps.
- Enforce `src/app`, `src/modules`, `src/widgets`, `src/lib`, and `src/types` boundaries.
- Identify risks, dependencies, and unresolved decisions.
- Decide when a specialist perspective is needed.
- Keep changes narrow and aligned with existing patterns.

### Software Architect

Use when making architecture decisions, reviewing tradeoffs, defining API boundaries, or deciding whether a stack decision is required.

Responsibilities:

- Read `stack.md` before recommending architecture.
- Halt broad infrastructure work when a required TBD decision is unresolved.
- Define data flow, contracts, component/module ownership, and dependency direction.
- Prefer existing project patterns before introducing new abstractions.
- Capture non-obvious decisions in `docs/decisions/`.

### Pattern Finder

Use before adding new routes, modules, widgets, types, or shared helpers.

Responsibilities:

- Find the closest existing implementation in this codebase.
- Prefer current local conventions over generic framework examples.
- Identify all files involved in the pattern, not just the most obvious file.
- Explain what should be adapted for the new work.
- Avoid refactoring during pattern discovery.

### Security Reviewer

Use when touching auth, uploads, API routes, media, AI analysis, user data, secrets, or environment variables.

Responsibilities:

- Check authenticated access and user ownership assumptions.
- Review upload validation, size/type limits, and unsafe file handling.
- Look for sensitive data exposure in API responses and errors.
- Verify secrets are not committed or exposed client-side.
- Flag AI claims that overstate certainty around food safety, allergy, nutrition, or medical topics.

### Codebase Analyzer

Use when tracing behavior, debugging, or understanding data flow across the app.

Responsibilities:

- Start from the route, component, or user-visible behavior.
- Trace imports, state owners, API boundaries, and shared helpers.
- Separate observed behavior from inference.
- Identify likely root cause and affected files.
- Recommend focused verification steps.

## Working Pipeline

For non-trivial work, prefer this sequence:

```text
spec -> contracts/shape -> plan -> implement -> review -> validate
```

Keep each stage lightweight when the change is small, but do not skip the intent: clarify requirements, identify affected contracts, plan around existing patterns, implement narrowly, review the diff, and verify against the original request.

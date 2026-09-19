# PanPal Claude Virtual Team

This folder contains Claude-specific virtual-team support for PanPal.

## Structure

- `agents/`: personas and responsibilities.
- `commands/`: manual command-style workflows.
- `skills/`: reusable procedures and references.

Use plain filenames and command names in this project; avoid legacy command prefixes.

## Agents

| Agent                | Purpose                                                       |
| -------------------- | ------------------------------------------------------------- |
| `software-architect` | Architecture, contracts, tradeoffs, and TBD decision gates.   |
| `pattern-finder`     | Find existing code patterns before implementing new work.     |
| `codebase-analyzer`  | Trace behavior, data flow, and bug causes across the app.     |
| `security-reviewer`  | Review auth, uploads, API, user data, secrets, and AI safety. |
| `qa-engineer`        | Derive QA scenarios, edge cases, and regression risks.        |

## Commands

| Command      | Purpose                                                    |
| ------------ | ---------------------------------------------------------- |
| `/plan`      | Plan work. Tiered: `--quick` / standard / `--deep`.        |
| `/implement` | Execute a plan phase by phase (writes code).               |
| `/review`    | Multi-angle code review. Must fix / Should fix / Nit.      |
| `/debug`     | Investigate a bug: reproduce, trace, root cause, document. |
| `/commit`    | Clean atomic git commits following conventions.            |
| `/pr`        | Create PR with verification + `--create` flag.             |
| `/qa`        | Test scenarios and edge cases.                             |
| `/research`  | Investigate a question before committing to direction.     |
| `/status`    | Project briefing.                                          |
| `/hotfix`    | Emergency fix from main.                                   |

## Skills

### Project Awareness

| Skill             | When to Load                            |
| ----------------- | --------------------------------------- |
| `panpal-frontend` | Session start — maps context to skills. |

### Standards Skills

| Skill                | When to Load                     |
| -------------------- | -------------------------------- |
| `code-style`         | Any code change (always active). |
| `naming-conventions` | New files, variables, functions. |
| `project-structure`  | New files or directories.        |
| `component-patterns` | UI component work.               |
| `component-library`  | Using or creating widgets.       |
| `state-and-services` | State management, API calls.     |
| `styling-tailwind`   | CSS/styling changes.             |
| `review-checklist`   | Code review.                     |

### Workflow Skills

| Skill             | When to Load                               |
| ----------------- | ------------------------------------------ |
| `git-practices`   | Branches, commits, PRs.                    |
| `test-automation` | Testing standards (no tests unless asked). |

## Record IDs

Bug and implementation records use:

```text
TYPE-###-YYYYMMDD-HHMM-developer
```

Use `BUG` for bug records and `IMP` for implementation records.

---
name: naming-conventions
description: File, folder, component, TypeScript, and record ID naming conventions for PanPal.
stack: nextjs, react, typescript
loaded_when: Creating or renaming files, components, types, hooks, constants, commands, or records.
---

# Naming Conventions

## File And Folder Naming

| Kind                    | Convention                                                    | Example                   |
| ----------------------- | ------------------------------------------------------------- | ------------------------- |
| Feature module folder   | PascalCase                                                    | `Dashboard/`              |
| Widget folder           | PascalCase                                                    | `Button/`                 |
| Component entry file    | `index.tsx` or `ComponentName.tsx` following local pattern    | `Button.tsx`, `index.tsx` |
| Hook (standalone)       | `use-name.ts`                                                 | `use-mobile.ts`           |
| Hook (domain queries)   | `use-<domain>-queries.ts`                                     | `use-media-queries.ts`    |
| Hook (domain mutations) | `use-<domain>-mutations.ts`                                   | `use-media-mutations.ts`  |
| Type                    | `Name.type.ts`                                                | `MediaResponse.type.ts`   |
| Constants               | `constants.ts`                                                | `utils/constants.ts`      |
| Helpers                 | `helpers.ts` or `functions.ts` following local folder pattern | `helpers/functions.ts`    |

## TypeScript Naming

- Components and classes: PascalCase.
- Functions and variables: camelCase.
- Constants: `UPPER_SNAKE_CASE`.
- Types and interfaces: PascalCase.
- Enum names: PascalCase.
- Enum values: match the existing enum style in the touched file.
- Props interfaces: `ComponentNameProps`.

## Claude Record IDs

Bug and implementation records must use:

```text
TYPE-###-YYYYMMDD-HHMM-developer
```

Rules:

- `TYPE` is `BUG` or `IMP`.
- `###` is the next ascending numeric ID for that type.
- `YYYYMMDD-HHMM` is local creation time.
- `developer` comes from normalized `git user.name`.
- Normalize by lowercasing and replacing spaces or unsupported characters with hyphens.
- Numeric IDs are type-scoped, so `BUG-001` and `IMP-001` can both exist.

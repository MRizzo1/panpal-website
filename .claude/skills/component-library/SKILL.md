---
name: component-library
description: Component sourcing priority and UI primitive rules for PanPal.
stack: react, typescript, tailwind, radix
loaded_when: Adding or choosing UI components in any feature.
---

# Component Library

Use this priority order when adding UI:

1. Existing PanPal widgets in `src/widgets`.
2. Existing PanPal modules/components in `src/modules` when the UI is feature-specific.
3. Radix primitives already present in the project.
4. lucide-react icons for iconography.
5. New local widget only when existing widgets cannot support the need.

## Rules

- Do not duplicate an existing widget.
- Prefer extending an existing widget with backward-compatible props.
- Use lucide-react icons for actions when an icon exists.
- Avoid raw controls when a local widget exists for the same purpose.
- Keep styling consistent with current Tailwind patterns.
- Do not introduce a new UI dependency unless it solves a concrete problem better than the current stack.

## Expected Existing Widgets

Check `src/widgets` before adding UI. Current patterns include:

- `Button`
- `Input`
- `Label`
- `PasswordInput`
- `Separator`
- `Sheet`
- `Sidebar`
- `Skeleton`
- `Tooltip`

---
name: styling-tailwind
description: Tailwind styling, responsive layout, and visual consistency conventions for PanPal.
stack: tailwind, react
loaded_when: Writing or modifying UI styling, class names, layout, or visual states.
---

# Styling With Tailwind

## Rules

- Prefer existing Tailwind patterns in nearby widgets/modules.
- Use `cn` from `src/lib/utils` for conditional class composition.
- Avoid inline `style={{ ... }}` except for truly dynamic values.
- Avoid hardcoded one-off colors when an existing token/class fits.
- Keep cards at modest radius and avoid nested card layouts.
- Use stable dimensions for upload areas, previews, sidebars, buttons, and repeated grids.
- Do not use viewport-width font scaling.
- Ensure text fits in buttons, cards, sidebars, and mobile layouts.

## Responsive UI

- Design mobile and desktop states intentionally.
- Avoid layout shifts from loading, hover, or dynamic labels.
- Keep dense app surfaces scan-friendly.
- Build the real workflow surface, not marketing sections, unless explicitly asked.

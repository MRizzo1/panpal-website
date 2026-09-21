---
name: styling-tailwind
description: Tailwind styling, responsive layout, and visual consistency conventions for PanPal.
stack: tailwind, react
loaded_when: Writing or modifying UI styling, class names, layout, or visual states.
---

# Styling With Tailwind

Visual language: warm contemporary product UI. Keep the brand palette. See `docs/decisions/2026-09-20-visual-language.md`.

## Rules

- Prefer existing Tailwind patterns in nearby widgets/modules.
- Use `cn` from `src/lib/utils` for conditional class composition.
- Avoid inline `style={{ ... }}` except for truly dynamic values.
- Avoid hardcoded one-off colors when an existing token/class fits. Do not use raw palette classes such as `bg-green-100`.
- Use hairline borders (`border`, `border-border`). Do not use `border-2 border-foreground` as default chrome.
- Use soft elevation tokens (`shadow-sm`, `shadow-md`, `shadow-lg`). Do not use `shadow-stamp*`.
- Do not use playful motion utilities (`animate-wiggle`, `animate-pop-in`, `animate-bounce-soft`, sticker shimmer).
- Keep cards at modest radius (`rounded-xl` / `rounded-2xl`). Cards do not lift or tilt by default. Avoid nested card layouts.
- Buttons use `rounded-xl`. Chips and icon buttons may stay `rounded-full`.
- Use stable dimensions for upload areas, previews, sidebars, buttons, and repeated grids.
- Do not use viewport-width font scaling.
- Ensure text fits in buttons, cards, sidebars, and mobile layouts.

## Responsive UI

- Design mobile and desktop states intentionally.
- Avoid layout shifts from loading, hover, or dynamic labels.
- Keep dense app surfaces scan-friendly.
- Build the real workflow surface, not marketing sections, unless explicitly asked.

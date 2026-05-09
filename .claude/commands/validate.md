---
name: validate
description: Validate PanPal work before considering it complete.
---

# Validate Command

Use this command-style workflow before considering work complete.

## Procedure

1. Compare the final behavior against the spec or user request.
2. Run the narrowest relevant checks:
    - `npm run lint` for TypeScript/React changes when feasible.
    - `npm run build` for route, server component, API, or configuration changes when feasible.
    - Manual browser verification for meaningful UI changes.
3. Report commands run and their outcomes.
4. Report any checks that could not run and why.

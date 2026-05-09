---
name: code-style
description: Import order, error handling, TypeScript, and UI text conventions for PanPal.
stack: nextjs, react, typescript
loaded_when: Writing or reviewing any .ts or .tsx file.
---

# Code Style

Use these standards when writing or reviewing PanPal code.

## Import Order

Keep imports grouped in this order:

```tsx
// 1. React and Next.js
import Link from 'next/link'

// 2. External libraries
import { Upload } from 'lucide-react'

// 3. Internal aliases and shared utilities
import { cn } from '@/lib/utils'

// 4. Shared widgets/components
import { Button } from '@/widgets/Button'

// 5. Modules and feature code
import { AnalysisDetailView } from '@/modules/AnalysisDetail/views'

// 6. Types
import MediaResponse from '@/types/Media/MediaResponse.type'

// 7. Local relative imports
import { columns } from './utils/columns'
```

Rules:

- Keep type-only imports explicit with `import type` when possible.
- Prefer `@/` aliases for cross-folder imports.
- Use relative imports only inside the same feature/widget folder.

## TypeScript

- Do not use `any`.
- Type API route inputs, API responses, component props, and shared helper returns.
- Keep prop interfaces near the component unless reused across modules.
- Put shared cross-module types in `src/types`.
- Prefer explicit boundary types over inference at API and service boundaries.

## Error Handling

- API routes should validate input, return predictable JSON responses, and avoid leaking internals.
- UI errors should be actionable and specific enough for retry or recovery.
- Log implementation details server-side only. Do not expose secrets, stack traces, tokens, or provider internals to users.

## User-Facing Text

- Keep UI copy concise and practical.
- Do not overstate AI certainty.
- Avoid food safety, allergy, nutrition, or medical certainty unless the feature explicitly supports it.

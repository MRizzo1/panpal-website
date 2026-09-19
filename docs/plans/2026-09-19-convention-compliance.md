---
date: 2026-09-19
feature: Frontend convention compliance audit and fixes
status: complete
---

# Plan: Convention Compliance Fixes

## Goal

Bring existing frontend code into alignment with project conventions defined in `.claude/skills/` (code-style, naming-conventions, project-structure, component-patterns).

## Summary of Violations Found

### Critical (functional bugs)

1. **Header missing `'use client'` and wrong Auth0 import** — `src/modules/Layout/widgets/Header/index.tsx` imports `useUser` from `@auth0/nextjs-auth0` (server SDK) instead of `@auth0/nextjs-auth0/client`. Uses hooks without `'use client'` directive.
2. **Missing `middleware.ts`** — `src/proxy.ts` exports an Auth0 middleware function but Next.js expects `src/middleware.ts`. Auth middleware likely not running.

### Structural (convention violations)

3. **Dead code** — several files exist but are never imported:
    - `src/components/ProtectedRoute/index.tsx` — 0 consumers
    - `src/types/Auth/AuthContext.type.ts` — 0 consumers
    - `src/lib/httpClient/classes/CancelToken.ts` — 0 consumers
    - `src/modules/Auth/utils/schema/loginFormSchema.ts` — 0 consumers (Auth0 handles login)
    - `src/app/test-env/page.tsx` — debug page exposing env var names, inline styles

4. **Misplaced modules** (project-structure: services/helpers go under `src/lib/`):
    - `src/services/AuthService.ts` and `src/services/MediaService.ts` — top-level `src/services/` folder, should be `src/lib/services/`
    - `src/lib/commonFunctions/` — vague name, contains only `stable` (JSON deep-clone for query keys) and `retryFun` (query retry logic). Only consumer: `useCommonQuery.ts`. These are TanStack Query helpers — should move into `src/hooks/queriesMutations/common/` as `query-helpers.ts` or inline into the one consumer.
    - Query key constants scattered: `MEDIA_QUERY_KEY` in `useUploadMedia.ts`, `MEDIA_LIST_QUERY_KEY` in `useListMedia.ts` — both imported cross-file. Should be in `src/hooks/queriesMutations/media/constants.ts`.

5. **Duplicated UI patterns** (violates component-patterns: extract reusable widgets):
    - `StatusBadge` duplicated in `MediaCard`, `GalleryView`, `AnalysisDetailView`
    - Star/score display duplicated in `MediaCard`, `GalleryView`, `AnalysisDetailView`
    - Auth guard (`useUser` → redirect → loading → null) duplicated in `DashboardView`, `GalleryView`, `AnalysisDetailView`

6. **File naming violations** (naming-conventions):
    - `src/types/QuerieMutations/` → typo, should be `QueryMutations`
    - `src/components/Providers.tsx` → should be `Providers/index.tsx` per folder convention

7. **Hook file naming inconsistency**:
    - `src/hooks/use-mobile.ts` follows `use-name.ts` convention
    - `src/hooks/queriesMutations/media/useGetMedia.ts` etc. follow camelCase
    - Need to pick one and normalize

8. **Type naming**: `anyObj` in `common.type.ts` is camelCase — types should be PascalCase

9. **Import order violations** in multiple files — external libraries imported after internal aliases

10. **Excessive comments** in `useCommonMutation.ts` and `httpClient/helpers/functions.ts` — convention says default to no comments

## Existing Patterns to Follow

- `src/hooks/use-mobile.ts` — correct hook file naming
- `src/modules/Dashboard/widgets/MediaUploader/index.tsx` — correct import order, widget structure
- `src/widgets/Button/` — correct widget folder structure (PascalCase folder, named file + index barrel)

## Implementation Phases

### Phase 1: Fix Critical Bugs

**Files:**

- `src/modules/Layout/widgets/Header/index.tsx` — modify — add `'use client'`, fix import to `@auth0/nextjs-auth0/client`
- `src/proxy.ts` → `src/middleware.ts` — rename — Next.js middleware must be at `src/middleware.ts` with `export { proxy as middleware }`

**Verification:**

- `npm run build` passes
- Header renders without RSC errors

### Phase 2: Remove Dead Code

**Files:**

- `src/components/ProtectedRoute/index.tsx` — delete
- `src/types/Auth/AuthContext.type.ts` — delete
- `src/lib/httpClient/classes/CancelToken.ts` — delete
- `src/modules/Auth/utils/schema/loginFormSchema.ts` — delete (Auth0 handles login; validator module kept for future forms)
- `src/app/test-env/page.tsx` — delete

**Verification:**

- `npm run build` passes
- No import errors

### Phase 3: Fix Module Placement

**Move services into `src/lib/`:**

- `src/services/AuthService.ts` → `src/lib/services/AuthService.ts`
- `src/services/MediaService.ts` → `src/lib/services/MediaService.ts`
- Delete `src/services/` after move
- Update all imports: `@/services/` → `@/lib/services/`

**Consolidate query helpers:**

- `src/lib/commonFunctions/general.ts` (`stable`) — move into `src/hooks/queriesMutations/common/query-helpers.ts`
- `src/lib/commonFunctions/queriesMutations.ts` (`retryFun`) — move into same file
- Delete `src/lib/commonFunctions/` directory (3 files)
- Update import in `useCommonQuery.ts`

**Extract query key constants:**

- `src/hooks/queriesMutations/media/constants.ts` — create — move `MEDIA_QUERY_KEY` and `MEDIA_LIST_QUERY_KEY` here
- `useUploadMedia.ts` — modify — remove constant, import from constants
- `useListMedia.ts` — modify — remove constant, import from constants
- `useDeleteMedia.ts`, `useReanalyzeMedia.ts`, `DashboardView.tsx` — modify — update imports

**Verification:**

- `npm run build` passes
- All imports resolve correctly

### Phase 4: Extract Duplicated UI Components

**Files:**

- `src/widgets/StatusBadge/StatusBadge.tsx` — create — extract from MediaCard
- `src/widgets/StatusBadge/index.ts` — create — barrel export
- `src/widgets/ScoreDisplay/ScoreDisplay.tsx` — create — extract from MediaCard
- `src/widgets/ScoreDisplay/index.ts` — create — barrel export
- `src/modules/Dashboard/widgets/MediaCard/index.tsx` — modify — use new widgets
- `src/modules/Gallery/views/GalleryView.tsx` — modify — use new widgets
- `src/modules/AnalysisDetail/views/AnalysisDetailView.tsx` — modify — use new widgets

**Auth guard dedup:**

- `src/hooks/use-auth-guard.ts` — create — shared hook for useUser + redirect + loading
- `src/modules/Dashboard/views/DashboardView.tsx` — modify — use hook
- `src/modules/Gallery/views/GalleryView.tsx` — modify — use hook
- `src/modules/AnalysisDetail/views/AnalysisDetailView.tsx` — modify — use hook

**Verification:**

- `npm run build` passes
- Visual parity with current UI

### Phase 5: Fix Naming Conventions

**Validator field files (lowercase → PascalCase):**

- `src/lib/validator/fields/booleanfield.ts` → `BooleanField.ts`
- `src/lib/validator/fields/textfield.ts` → `TextField.ts`
- `src/lib/validator/fields/emailfield.ts` → `EmailField.ts`
- `src/lib/validator/fields/numberfield.ts` → `NumberField.ts`
- `src/lib/validator/fields/urlfield.ts` → `URLField.ts`
- `src/lib/validator/fields/dropdownfield.ts` → `DropdownField.ts`
- `src/lib/validator/fields/field.ts` → `Field.ts`
- `src/lib/validator/fields/index.ts` — modify — update import paths

**Other naming fixes:**

- `src/types/QuerieMutations/` → `src/types/QueryMutations/` — rename folder
- `src/types/common.type.ts` — modify — rename `anyObj` → `AnyObject`
- `src/hooks/queriesMutations/common/useCommonQuery.ts` — modify — update type import
- `src/components/Providers.tsx` → `src/components/Providers/index.tsx` — restructure

**Hook file naming (normalize to kebab-case):**

- `src/hooks/queriesMutations/common/useCommonQuery.ts` → `use-common-query.ts`
- `src/hooks/queriesMutations/common/useCommonMutation.ts` → `use-common-mutation.ts`
- `src/hooks/queriesMutations/media/useGetMedia.ts` → `use-get-media.ts`
- `src/hooks/queriesMutations/media/useListMedia.ts` → `use-list-media.ts`
- `src/hooks/queriesMutations/media/useUploadMedia.ts` → `use-upload-media.ts`
- `src/hooks/queriesMutations/media/useDeleteMedia.ts` → `use-delete-media.ts`
- `src/hooks/queriesMutations/media/useReanalyzeMedia.ts` → `use-reanalyze-media.ts`
- All consumers — modify — update import paths

**Verification:**

- `npm run build` passes
- All imports resolve correctly

### Phase 6: Fix Import Order and Clean Comments

**Files:**

- `src/hooks/queriesMutations/common/useCommonQuery.ts` — modify — reorder imports (React → external → internal → types)
- `src/hooks/queriesMutations/common/useCommonMutation.ts` — modify — remove excessive JSDoc comments, reorder imports
- `src/lib/httpClient/helpers/functions.ts` — modify — remove excessive JSDoc comments
- `src/modules/Layout/widgets/Header/index.tsx` — modify — reorder imports
- Any other files with misordered imports

**Verification:**

- `npm run build` passes
- Imports follow code-style skill order

## Risks

- **Renaming hook files** — many import paths change. One missed update breaks build. Mitigated by `npm run build` after each rename batch.
- **Middleware rename** — if `proxy.ts` was intentionally not `middleware.ts`, renaming could change app behavior. Verify Auth0 middleware activates correctly.
- **StatusBadge extraction** — visual variants differ slightly between MediaCard (small) and AnalysisDetailView (larger). Widget needs size prop or variants.

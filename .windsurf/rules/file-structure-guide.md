---
trigger: always_on
---

# Directory Structure Standards

### Page Modules (`src/modules/[ModuleName]`)

Every major page or feature must be encapsulated in a module folder.

- **`/view`**: Contains the primary entry-point component. The Next.js `page.tsx` must import this.
- **`/widgets`**: Subfolders for components modularized for this specific page (e.g., `src/modules/Dashboard/widgets/ThisPageListing/index.tsx`).
- **`/utils`**: Local `constants.ts`, `helpers.ts`, and logic strictly useful for this section only.

### Services (`src/services`)

- Store logic for API interactions and business rules as **Classes**.
- File naming: `[Name]Service.ts` (e.g., `AuthService.ts`, `TrainerService.ts`).

### Type System (`src/types`)

- **Pathing**: Organized by domain in subfolders (e.g., `src/types/Auth/User.type.ts`).
- **Granularity**: Each file saves exactly **one** interface.
- **Naming**: All interfaces must start with **`I`** (e.g., `IUser`).
- **DTOs**: Requests or responses go in subfolders (e.g., `src/types/Auth/response/UserResponse.type.ts`).
- **Common**: Shared types and enums for the whole system go in `src/types/common.type.ts`.

### Components & Widgets

- **`src/components`**: Abstract, reusable logic-heavy components (e.g., `ProtectedRoute/index.tsx`, `Gate/index.tsx`, `Censor/index.tsx`).
- **`src/widgets`**: Common UI building blocks and widgets used across the whole system (e.g., buttons, tables).

### Shared Logic (`src/lib` & `src/hooks`)

- **`src/lib`**: Global utilities and wrappers used by the whole app.
    - `httpCommons.ts`: Enhanced fetch wrapper.
    - `validators/`: Custom Zod schemas.
    - `commonFunction/`: Subfolders for shared helpers (e.g., `date/` for date helpers).
- **`src/hooks`**: Custom React hooks for the whole application.

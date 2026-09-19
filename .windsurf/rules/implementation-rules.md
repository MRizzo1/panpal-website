---
trigger: always_on
---

# Coding Guidelines

- My project's programming language is **TypeScript** with **Next.js**.
- Use **early returns** when possible to reduce nesting and improve readability.

# Implementation Rules

- **Strict Page Isolation**: Files in `src/app` should remain thin, serving only as routing triggers that render the `src/modules/[ModuleName]/view` component.
- **Barrel Exports**: Use `index.tsx` files inside component/widget folders to maintain clean imports.
- **Type Safety**: Avoid `any`. Always use the interfaces defined in `src/types` or imported from dependency if needed.
- **Zod Integration**: Define validation schemas in `src/lib/validators` to ensure data integrity across the app.
- **Error Handling**: Always handle errors gracefully and provide meaningful error messages to the user.
- **Performance**: Optimize components for performance, especially those that are rendered frequently.
- **Accessibility**: Ensure all components are accessible and follow WCAG guidelines.
- **Code Quality**: Follow best practices and maintain clean, readable, and maintainable code.
- **Modularize**: Keep components small and focused on a single responsibility.
- **Reusability**: Create reusable components and utilities to avoid code duplication.
- **Calls to API**: Always use the services defined in `src/lib/services` and `httpClient` from `src/lib/httpClient` for outbound HTTP, including API routes. Do not call `fetch(` outside `src/lib/httpClient/**`. Then, use the queries and mutations from `src/hooks` to consume the data, create one if missing any.
- **State Management**: Use Zustand for global state management. Avoid prop drilling.
- **Shadcn**: Use shadcn components for UI elements. Do not create custom components for basic UI elements. If a component is complex, like Drag and Drop for upload files, user modern dependency.

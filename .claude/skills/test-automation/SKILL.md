---
name: test-automation
description: Testing standards for PanPal. Load when planning tests, reviewing test coverage, or writing tests. Do not add automated tests unless the user asks.
---

# Test Automation Standards (PanPal)

Rules for testing in PanPal. This file defines when tests are needed, how they're structured, and QA expectations.

## Default: Do Not Add Automated Tests Unprompted

**Do not create or modify test files unless the user explicitly asks** (e.g. "add tests", "write a test for X", "cover this with vitest").

- Implementation is complete without test files by default.
- Use this skill to **plan manual QA** or, when asked, to **place and structure** tests.
- `data-testid` on new interactive elements is still encouraged; that is not adding tests.

## When a Test Is Required (only if explicitly requested)

Add or update tests when the user asks and a change touches:

| What changed                 | Required test              | Priority |
| ---------------------------- | -------------------------- | -------- |
| New page or user flow        | Component/integration test | P0       |
| New API route handler        | API route test             | P0       |
| Bug fix on existing behavior | Test reproducing the bug   | P1       |
| Pure utility/helper function | Unit test                  | P1       |
| Auth guard or middleware     | Auth flow test             | P0       |

### Usually no new automation needed

- Pure refactors with no behavior change.
- Visual-only or copy changes.
- Documentation or skill updates.
- Tailwind class changes only.

If no automation is added, note in PR: `Testing: manual verification only — [reason]`.

## Test Layout

| Kind                        | Runner                     | Location                              |
| --------------------------- | -------------------------- | ------------------------------------- |
| Unit tests (utils, helpers) | Vitest or Jest             | `__tests__/` or `*.test.ts` colocated |
| Component tests             | Testing Library + Vitest   | `__tests__/` near component           |
| API route tests             | Vitest                     | `__tests__/api/`                      |
| E2E tests                   | Playwright (if configured) | `e2e/` or `tests/e2e/`                |

Follow whatever convention already exists in the codebase. If no tests exist yet, prefer colocated `__tests__/` folders.

## Test Structure

```ts
import { describe, it, expect } from 'vitest'

describe('functionName', () => {
    it('returns expected result when given valid input', () => {
        expect(functionName(validInput)).toBe(expectedOutput)
    })

    it('throws when given invalid input', () => {
        expect(() => functionName(invalidInput)).toThrow()
    })
})
```

- `describe` = unit under test. `it` = observable behavior.
- Happy path + at least one edge/error case.
- Assert behavior, not implementation details.
- Use factories for test data, not raw object literals repeated across tests.

## Coverage Expectations (manual QA and tests)

For each behavior change, define at least:

1. **Happy path** (P0) — primary user flow works.
2. **One edge or error path** (P1) — invalid input, empty state, network failure.
3. **One regression check** (P1/P2) — adjacent flow sharing components/state.

## Selector and UI Assertions

- Interactive elements should expose stable `data-testid` attributes.
- Loading, empty, and error states must be explicit.
- Keep feature root mounted while loading (no conditional unmount).

## PR Quality Gate (QA lens)

- [ ] Changed behavior has scenario coverage (manual and/or automated).
- [ ] New tests colocated properly and will run in CI.
- [ ] Error/retry/empty states covered.
- [ ] Auth/access checks verified when relevant.
- [ ] `data-testid` present on new interactive elements.
- [ ] Regression surface listed.

---
name: research
description: Investigate a question thoroughly — market, technical, or codebase — and document findings.
---

# Research

Investigate a question before committing to a direction. Market questions, technical questions, or codebase questions. Find concrete, actionable answers.

## Invocation

- `/research What auth library should we use?` — starts immediately.
- `/research --scope=market How do meal planning apps monetize?` — scoped to market.
- `/research --scope=technical Should we use WebSockets or SSE?` — scoped to technical.
- `/research --scope=codebase How does the current upload flow work?` — scoped to codebase.
- `/research --deep ...` — spawn agents for parallel investigation.
- `/research` — interactive, asks what to investigate.

## Process

### Phase 1: Scope and Plan

Classify the question:

- **Market:** Competitors, pricing, user behavior, business models.
- **Technical:** Libraries, APIs, architecture patterns, tradeoffs.
- **Codebase:** How existing code works, data flow, integration points.

Break into 2-4 sub-questions:

```
Your question: "What's the best way to handle image uploads?"

I'll investigate:
1. What upload libraries work with Next.js App Router?
2. How do they compare on our needs: size limits, preview, progress?
3. What does our existing codebase already have for file handling?

Starting now.
```

### Phase 2: Execute Research

**Default (no `--deep`):** Use WebSearch, Glob, Grep, Read directly.
**With `--deep`:** Spawn codebase-analyzer and/or web research agents.

#### Market Research

Search competitors, user sentiment (Reddit, HN), industry data, business models.

#### Technical Research

Identify 3-5 realistic candidates. Compare: docs quality, maintenance, stack fit, tradeoffs that would change the choice.

#### Codebase Research

Locate relevant code, trace data flow with file:line references, identify patterns and dependencies.

### Phase 3: Synthesize

**Answer first, evidence second:**

```
**Short answer:** [Direct answer in 1-2 sentences]
**Why:** [2-3 sentences supporting reasoning]

**Recommendation:** [What I'd choose and why]
**Alternatives considered:**
- [Option B]: [What it does better / what it lacks]

**What would change my recommendation:**
- [Condition]

**Couldn't determine:**
- [Gaps]
```

### Phase 4: Document

Save to `docs/research/YYYY-MM-DD-description.md`:

```markdown
---
date: YYYY-MM-DD
scope: [market|technical|codebase|mixed]
question: '[Original question]'
status: complete
decision: '[Recommendation]'
---

# Research: [Question Title]

## Short Answer

## Findings

### [Sub-question 1]

### [Sub-question 2]

## Recommendation

## Gaps

## Sources
```

## Guidelines

1. **Answer first** — lead with the answer, not the process.
2. **Be opinionated** — pick the best option and say why. "It depends" is not helpful.
3. **Cite everything** — URLs or file:line references for every claim.
4. **Stay focused** — answer one question well, not five shallowly.
5. **HARD BOUNDARY — No implementation** — produces a RESEARCH DOCUMENT, never code.

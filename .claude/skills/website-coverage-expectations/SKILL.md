---
name: website-coverage-expectations
description: Coverage bar for a page or feature area — every interactive element gets a test
---

# Page / feature coverage expectations

Use this as an **acceptance checklist** when adding specs for a page or feature region.

## Coverage

- Every **interactive** control (links, buttons, filters, tabs) that users rely on should have at least one dedicated `test()` or a clearly scoped describe block.
- Reuse assertions for shared chrome (header/footer) — do not duplicate blindly across every page spec.

## Data

- Prefer **deterministic fixtures** (seed or factory) over production happenstance
- Document in `tc-doc` `precondition` when a test depends on specific data
- Mutations: `` skill

## Readability

- Mandatory `tc-doc` for functional tests exported to manual QA
- Accessibility-first selectors
- One outcome per test: `` skill

## Before marking done

- [ ] Interactive elements in scope have tests
- [ ] `tc-doc` mirrors visible UI copy
- [ ] `npm run validate:test-case-ids` passes
- [ ] Spec green against configured **config `app.url`**

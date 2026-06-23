---
name: project-rules-index
description: Index of project rules — read the matching rule before editing tests, helpers, seed, or config
---

# Project rules index

Read the matching skill **before** changing code. Rules compose — read every skill that matches your task.

| Area                   | Skill                                                                                              |
| ---------------------- | -------------------------------------------------------------------------------------------------- |
| **Core Playwright**    | `playwright-rule`                                                                                  |
| **Config / baseURL**   | `config-conventions`                                                                               |
| **App mapping**        | `application-under-test`                                                                           |
| **Package manager**    | `npm-package-manager`                                                                              |
| **Helpers layout**     | `helper-layout`, `domain-flow-helpers`                                                             |
| **Snapshots**          | `playwright-snapshot-separation`                                                                   |
| **TC IDs & export**    | `test-case-id-convention`, `tc-doc-manual-walkthrough`                                             |
| **Test style**         | `single-scenario-per-test`, `yes-no-radio-disambiguation`                                          |
| **Fixtures**           | `stable-vs-disposable-fixtures`, `mutations-on-disposable-only`                                    |
| **Auth / projects**    | `project-storagestate-mapping`                                                                     |
| **Seed (optional)**    | `seed-environment`, `seed-cli`, `idempotent-ensure-converge`, `automation-prefix-prepare-contract` |
| **Coverage checklist** | `website-coverage-expectations`                                                                    |
| **Frontend / a11y**    | `frontend-source-aria-only`                                                                        |
| **Failures**           | `failure-remediation-policy`                                                                       |
| **Forms**              | `multitab-form-edit`, `api-field-vs-ui-label`                                                      |
| **Ad-hoc scripts**     | `ad-hoc-cleanup-scripts`                                                                           |

**Cursor:** the same guidance lives under `.cursor/rules/` — keep both in sync when you specialize for your app.

The one-line description in each file is navigation only — always read the full rule.

---
name: commit-messages
description: Semantic git commit messages — type + short subject, no scope, no long body
---

# Commit messages

This repo uses **semantic commit messages** enforced by **commitlint** (Husky `commit-msg` hook).

## Format

```text
<type>: <subject>
```

- **No scope** — do not use `feat(auth): …` or `fix(e2e): …`. Write `feat: add login test` instead.
- **Short subject** — one line, present tense, **≤ 50 characters**, no trailing period.
- **No long body required** — a single subject line is enough. Add a body only when one short paragraph truly helps; keep each body line ≤ 100 characters.

## Types

| Type       | Use for                                                 |
| ---------- | ------------------------------------------------------- |
| `feat`     | New user-facing behavior or test coverage               |
| `fix`      | Bug fix (app, tests, or tooling the user relies on)     |
| `docs`     | README, GETTING_STARTED, rules, comments                |
| `style`    | Formatting only — no logic change                       |
| `refactor` | Code change without new feature or bug fix              |
| `test`     | Tests only                                              |
| `chore`    | Deps, config, hooks, scripts — no production test logic |
| `ci`       | GitHub Actions, GitLab CI, pipeline config              |
| `perf`     | Performance improvement                                 |
| `revert`   | Revert a prior commit                                   |

## Good examples

```text
feat: add homepage smoke test
fix: wait for docs nav before assert
docs: update gitignore from gitignore.io
chore: bump playwright to 1.61.0
ci: align gitlab-ci with github workflows
```

## Bad examples

```text
feat(auth): add login test          # scope not allowed
docs: add DRY primer and learning links disclaimer to README  # subject too long
fix: fixed the bug.                 # past tense + period
chore(update): refresh deps         # scope not allowed
```

## When committing

- Match this format exactly or the hook will reject the commit.
- Prefer the **shortest clear subject** — type + a few words, not a full sentence of explanation.

References: [Conventional Commits](https://www.conventionalcommits.org/), [Semantic commit messages](https://seesparkbox.com/foundry/semantic_commit_messages).

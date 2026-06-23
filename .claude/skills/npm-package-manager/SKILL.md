---
name: npm-package-manager
description: Use npm (not yarn/pnpm) for this Playwright template — install, scripts, and CI
---

# Package manager — npm

This repository uses **npm** as the package manager.

- Prefer **`npm install`**, **`npm run <script>`**, and **`npx <command>`** when suggesting commands.
- CI uses **`npm ci`** with `package-lock.json`.
- Do not default to `yarn` or `pnpm` unless the user explicitly requests another tool.

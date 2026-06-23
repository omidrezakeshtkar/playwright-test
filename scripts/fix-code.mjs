#!/usr/bin/env node
/**
 * Apply ESLint auto-fixes and Prettier formatting across the repo.
 * Same checks as the Husky pre-commit hook, but for the full tree.
 *
 * Usage: npm run fix
 */

import { spawnSync } from 'node:child_process';

const steps = [
  { name: 'ESLint', command: 'eslint', args: ['.', '--fix'] },
  { name: 'Prettier', command: 'prettier', args: ['--write', '.'] },
];

let failed = false;

for (const step of steps) {
  console.log(`\n▶ ${step.name}…`);
  const result = spawnSync('npx', [step.command, ...step.args], {
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

  if (result.status !== 0) {
    console.error(`✖ ${step.name} failed (exit ${result.status ?? 1})`);
    failed = true;
    break;
  }
}

if (failed) {
  process.exit(1);
}

console.log('\n✔ Code formatted and lint-fixed.');

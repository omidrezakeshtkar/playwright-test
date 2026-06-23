import { execFileSync } from 'child_process';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'fs';
import { join, relative } from 'path';

import sharp from 'sharp';

const repoRoot = join(__dirname, '..');
const rootDir = join(repoRoot, 'src', 'tests', 'snapshot');

function oxipngBinPath(): string {
  return join(
    repoRoot,
    'node_modules',
    '.bin',
    process.platform === 'win32' ? 'oxipng.cmd' : 'oxipng',
  );
}

function runOxipngInPlace(filePath: string): boolean {
  try {
    execFileSync(oxipngBinPath(), ['-o', 'max', '--strip', 'safe', filePath], {
      cwd: repoRoot,
      stdio: 'ignore',
    });
    return true;
  } catch {
    return false;
  }
}

function* listSnapshotPngs(dir: string): Generator<string> {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (!e.isDirectory()) {
      continue;
    }
    if (e.name.endsWith('.spec.ts-snapshots')) {
      for (const f of readdirSync(p, { withFileTypes: true })) {
        if (f.isFile() && f.name.endsWith('.png')) {
          yield join(p, f.name);
        }
      }
    } else {
      yield* listSnapshotPngs(p);
    }
  }
}

async function compressOne(filePath: string): Promise<{ before: number; after: number }> {
  const before = statSync(filePath).size;
  const original = readFileSync(filePath);
  const pipeline = sharp(original);
  const [bufFlat, bufProg] = await Promise.all([
    pipeline
      .clone()
      .png({
        compressionLevel: 9,
        adaptiveFiltering: true,
        progressive: false,
      })
      .toBuffer(),
    pipeline
      .clone()
      .png({
        compressionLevel: 9,
        adaptiveFiltering: true,
        progressive: true,
      })
      .toBuffer(),
  ]);
  let best = bufFlat.length <= bufProg.length ? bufFlat : bufProg;
  if (best.length > before) {
    best = original;
  }
  writeFileSync(filePath, best);
  const ranOxipng = runOxipngInPlace(filePath);
  if (!ranOxipng) {
    console.warn(
      `oxipng skipped for ${relative(rootDir, filePath)} (binary missing or error); sharp-only output kept.`,
    );
  }
  const after = statSync(filePath).size;
  return { before, after };
}

async function main(): Promise<void> {
  const files = [...listSnapshotPngs(rootDir)];
  if (files.length === 0) {
    console.log('No PNG baselines under src/tests/snapshot/**/*-snapshots/.');
    process.exit(0);
  }

  let totalBefore = 0;
  let totalAfter = 0;
  for (const filePath of files) {
    const { before, after } = await compressOne(filePath);
    totalBefore += before;
    totalAfter += after;
    const rel = relative(rootDir, filePath);
    const pct = before ? (((before - after) / before) * 100).toFixed(1) : '0';
    if (after < before) {
      console.log(`${rel}: ${before} → ${after} bytes (−${pct}%)`);
    } else if (after > before) {
      console.log(`${rel}: ${before} → ${after} bytes (+${pct}%)`);
    } else {
      console.log(`${rel}: ${before} bytes (unchanged)`);
    }
  }

  const saved = totalBefore - totalAfter;
  const pct = totalBefore ? ((saved / totalBefore) * 100).toFixed(1) : '0';
  console.log(`Total: ${totalBefore} → ${totalAfter} bytes (saved ${saved} bytes, ${pct}%)`);
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});

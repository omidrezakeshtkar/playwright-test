/**
 * Validates TC-* test case IDs (duplicates) and optional strict title / priority rules.
 *
 * Run: npx ts-node scripts/validate-test-case-ids.ts [--strict-tc] [--strict-priority]
 *
 * - Snapshot specs are validated with the same TC-ID format.
 */

import * as fs from 'fs';
import * as path from 'path';

import { parseTcTitle } from './test-case-metadata';

const TESTS_DIR = path.join(__dirname, '../src/tests');
const TEST_RE = /test(\.(?:skip|fixme))?\s*\(\s*(?:'([^']*)'|"([^"]*)")/g;

function findSpecFiles(dir: string, baseDir: string): string[] {
  const results: string[] = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      results.push(...findSpecFiles(full, baseDir));
    } else if (e.isFile() && e.name.endsWith('.spec.ts')) {
      results.push(path.relative(baseDir, full));
    }
  }
  return results.sort();
}

function lineNumberAtIndex(content: string, index: number): number {
  return content.slice(0, index).split('\n').length;
}

function extractOptionsObject(content: string, afterQuoteIndex: number): string | null {
  let i = afterQuoteIndex;
  while (i < content.length && /[\s,]/.test(content[i])) i++;
  if (content[i] !== '{') return null;
  const start = i;
  let depth = 1;
  i += 1;
  while (i < content.length && depth > 0) {
    const c = content[i];
    if (c === '{') depth++;
    else if (c === '}') depth--;
    i++;
  }
  return depth === 0 ? content.slice(start, i) : null;
}

function collectQuotedStrings(text: string): string[] {
  const out: string[] = [];
  const quoted = text.match(/['"]([^'"]*)['"]/g);
  if (quoted) {
    for (const q of quoted) {
      const t = q.slice(1, -1).trim();
      if (t) out.push(t);
    }
  }
  return out;
}

function resolveSpreadIdent(fileContent: string, ident: string, seen: Set<string>): string[] {
  if (seen.has(ident)) return [];
  seen.add(ident);
  const constRe = new RegExp(
    `(?:const|let|var)\\s+${ident}\\s*(?::\\s*[^=]+)?\\s*=\\s*\\[([\\s\\S]*?)\\]`,
  );
  const m = fileContent.match(constRe);
  if (!m) return [];
  return parseTagListInner(m[1], fileContent, seen);
}

function parseTagListInner(inner: string, fileContent: string, seen: Set<string>): string[] {
  const tags = collectQuotedStrings(inner);
  const spreadRe = /\.\.\.\s*([A-Za-z_$][\w$]*)/g;
  let sm: RegExpExecArray | null;
  while ((sm = spreadRe.exec(inner)) !== null) {
    tags.push(...resolveSpreadIdent(fileContent, sm[1], seen));
  }
  return tags;
}

function parseTagsFromOptions(optionsStr: string, fileContent: string = ''): string[] {
  const tagMatch = optionsStr.match(/tag:\s*\[([\s\S]*?)\]/);
  if (!tagMatch) return [];
  return parseTagListInner(tagMatch[1], fileContent, new Set<string>());
}

function countPriorityTags(tags: string[]): number {
  let n = 0;
  if (tags.includes('@priority-low')) n++;
  if (tags.includes('@priority-medium')) n++;
  if (tags.includes('@priority-high')) n++;
  return n;
}

interface ITestOccurrence {
  relativePath: string;
  line: number;
  title: string;
  parsed: ReturnType<typeof parseTcTitle>;
  tags: string[];
}

function parseArgs(): { strictTc: boolean; strictPriority: boolean } {
  const args = process.argv.slice(2);
  return {
    strictTc: args.includes('--strict-tc'),
    strictPriority: args.includes('--strict-priority'),
  };
}

function collectTests(): ITestOccurrence[] {
  const relativePaths = findSpecFiles(TESTS_DIR, TESTS_DIR);
  const out: ITestOccurrence[] = [];

  for (const rel of relativePaths) {
    const fullPath = path.join(TESTS_DIR, rel);
    const content = fs.readFileSync(fullPath, 'utf8');
    let m: RegExpExecArray | null;
    const re = new RegExp(TEST_RE.source, 'g');
    while ((m = re.exec(content)) !== null) {
      const afterMatch = m.index + m[0].length;
      const optionsStr = extractOptionsObject(content, afterMatch);
      const tags = optionsStr ? parseTagsFromOptions(optionsStr, content) : [];
      const title = (m[2] ?? m[3] ?? '').trim();
      out.push({
        relativePath: rel,
        line: lineNumberAtIndex(content, m.index),
        title,
        parsed: parseTcTitle(title),
        tags,
      });
    }
  }

  return out;
}

function main(): void {
  const { strictTc, strictPriority } = parseArgs();
  const tests = collectTests();

  const idToLocations = new Map<string, { relativePath: string; line: number }[]>();

  let exitCode = 0;

  for (const t of tests) {
    if (!t.parsed?.testCaseId) continue;
    const id = t.parsed.testCaseId;
    if (!idToLocations.has(id)) idToLocations.set(id, []);
    idToLocations.get(id)!.push({
      relativePath: t.relativePath,
      line: t.line,
    });
  }

  for (const [id, locs] of idToLocations) {
    if (locs.length > 1) {
      console.error(`Duplicate Test Case ID "${id}":`);
      for (const loc of locs) {
        console.error(`  ${loc.relativePath}:${loc.line}`);
      }
      exitCode = 1;
    }
  }

  for (const t of tests) {
    if (strictTc && !t.parsed) {
      console.error(
        `[strict-tc] Title must start with TC-{{PLATFORM}}-{{MODULE}}-{{NNN}} objective:\n  ${t.relativePath}:${t.line}\n  ${t.title}`,
      );
      exitCode = 1;
    }

    if (strictPriority) {
      const n = countPriorityTags(t.tags);
      if (n !== 1) {
        console.error(
          `[strict-priority] Expected exactly one of @priority-low, @priority-medium, @priority-high (${n} found):\n  ${t.relativePath}:${t.line}\n  ${t.title}`,
        );
        exitCode = 1;
      }
    }
  }

  process.exit(exitCode);
}

main();

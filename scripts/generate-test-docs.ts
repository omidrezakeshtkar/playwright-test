/**
 * Reads Playwright spec files and generates Markdown, CSV, or test-case CSV / XLSX.
 *
 * Run: npx ts-node scripts/generate-test-docs.ts [options] [all]
 * Output (no args): TEST_SCENARIOS.md at project root.
 * Output (all / --mode=all): scenarios-reports/YYYY-MM-DD/scenarios-all.md
 * Options:
 *   --tags=@smoke,@landing
 *   --format=csv|md
 *   --csv-variant=legacy|test-case  (with --format=csv; legacy = Area,Describe,File,…)
 *   --test-case-export  → scenarios-reports/<date>/test-cases.csv + test-cases.xlsx
 *   --test-case-export-layout=single|multi  (with --test-case-export; default single: one sheet + Section column; multi = legacy tabs, CSV without Section)
 */

import * as fs from 'fs';
import * as path from 'path';

import ExcelJS from 'exceljs';

import type { ITcDocFields, ITestCaseRow } from './test-case-metadata';
import {
  buildTestCaseRow,
  extractTcDocBeforeTest,
  getTestCaseSectionLabel,
  sanitizeExcelSheetName,
} from './test-case-metadata';

const TESTS_DIR = path.join(__dirname, '../src/tests');
const PROJECT_ROOT = path.join(__dirname, '..');
const DEFAULT_OUTPUT_FILE = path.join(PROJECT_ROOT, 'TEST_SCENARIOS.md');
const DEFAULT_REPORT_BASE = 'scenarios-reports';

interface TestScenario {
  name: string;
  skipped: boolean;
  tags: string[];
  tcDoc: ITcDocFields | null;
}

interface SpecEntry {
  filePath: string;
  relativePath: string;
  describe: string;
  scenarios: TestScenario[];
}

type ITestCaseExportLayout = 'single' | 'multi';

interface CliOptions {
  tags: string[];
  format: 'md' | 'csv';
  modeAll: boolean;
  outDir: string;
  csvVariant: 'legacy' | 'test-case';
  testCaseExport: boolean;
  testCaseExportLayout: ITestCaseExportLayout;
}

// Match test.describe('...') or test.describe("...")
const DESCRIBE_RE = /test\.describe\s*\(\s*['"]([^'"]*)['"]/;
// Match test('...') or test("...") — use per-quote rules so titles may contain the other quote (e.g. 'Verify "Tab" name')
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

function parseSpecFile(relativePath: string): SpecEntry | null {
  const fullPath = path.join(TESTS_DIR, relativePath);
  const content = fs.readFileSync(fullPath, 'utf8');

  const describeMatch = content.match(DESCRIBE_RE);
  const describe = describeMatch ? describeMatch[1].trim() : '';

  const scenarios: TestScenario[] = [];
  let m: RegExpExecArray | null;
  const re = new RegExp(TEST_RE.source, 'g');
  while ((m = re.exec(content)) !== null) {
    const afterMatch = m.index + m[0].length;
    const optionsStr = extractOptionsObject(content, afterMatch);
    const tags = optionsStr ? parseTagsFromOptions(optionsStr, content) : [];
    const tcDoc = extractTcDocBeforeTest(content, m.index);
    const title = (m[2] ?? m[3] ?? '').trim();
    scenarios.push({
      name: title,
      skipped: Boolean(m[1]),
      tags,
      tcDoc,
    });
  }

  if (!describe && scenarios.length === 0) return null;

  return {
    filePath: fullPath,
    relativePath,
    describe: describe || '(no describe)',
    scenarios,
  };
}

function parseArgs(): CliOptions {
  const args = process.argv.slice(2);
  const options: CliOptions = {
    tags: [],
    format: 'md',
    modeAll: false,
    outDir: DEFAULT_REPORT_BASE,
    csvVariant: 'legacy',
    testCaseExport: false,
    testCaseExportLayout: 'single',
  };

  for (const arg of args) {
    if (arg === 'all') {
      options.modeAll = true;
      continue;
    }
    if (arg === '--test-case-export') {
      options.testCaseExport = true;
      continue;
    }
    if (arg.startsWith('--test-case-export-layout=')) {
      const layoutArgPrefix = '--test-case-export-layout=';
      const v = arg.slice(layoutArgPrefix.length).trim().toLowerCase();
      if (v !== 'single' && v !== 'multi') {
        console.error(
          `Invalid --test-case-export-layout: expected single or multi, got "${arg.slice(layoutArgPrefix.length)}"`,
        );
        process.exit(1);
      }
      options.testCaseExportLayout = v;
      continue;
    }
    if (arg.startsWith('--tags=')) {
      options.tags = arg
        .slice(7)
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      continue;
    }
    if (arg.startsWith('--format=')) {
      const v = arg.slice(9).toLowerCase();
      if (v === 'csv' || v === 'md') options.format = v;
      continue;
    }
    if (arg.startsWith('--csv-variant=')) {
      const v = arg.slice(14).toLowerCase();
      if (v === 'legacy' || v === 'test-case') options.csvVariant = v;
      continue;
    }
    if (arg === '--mode=all') {
      options.modeAll = true;
      continue;
    }
    if (arg.startsWith('--out-dir=')) {
      options.outDir = arg.slice(10).trim() || DEFAULT_REPORT_BASE;
    }
  }

  return options;
}

function filterByTags(entries: SpecEntry[], tagList: string[]): SpecEntry[] {
  if (tagList.length === 0) return entries;
  const set = new Set(tagList);
  return entries
    .map((e) => ({
      ...e,
      scenarios: e.scenarios.filter((s) => s.tags.some((t) => set.has(t))),
    }))
    .filter((e) => e.scenarios.length > 0);
}

function groupByArea(entries: SpecEntry[]): Map<string, SpecEntry[]> {
  const byArea = new Map<string, SpecEntry[]>();
  for (const e of entries) {
    const topDir = e.relativePath.split(path.sep)[0] ?? 'other';
    if (!byArea.has(topDir)) byArea.set(topDir, []);
    byArea.get(topDir)!.push(e);
  }
  return byArea;
}

function getArea(relativePath: string): string {
  return relativePath.split(path.sep)[0] ?? 'other';
}

function escapeCsvCell(value: string): string {
  if (!/[\n",]/.test(value)) return value;
  return '"' + value.replace(/"/g, '""') + '"';
}

function toLegacyCsv(entries: SpecEntry[]): string {
  const header = 'Area,Describe,File,Scenario,Status,Tags';
  const rows: string[] = [header];
  for (const e of entries) {
    const area = getArea(e.relativePath);
    for (const s of e.scenarios) {
      const status = s.skipped ? 'Skipped' : 'Active';
      const tagsCell = s.tags.join(';');
      rows.push(
        [
          escapeCsvCell(area),
          escapeCsvCell(e.describe),
          escapeCsvCell(e.relativePath),
          escapeCsvCell(s.name),
          escapeCsvCell(status),
          escapeCsvCell(tagsCell),
        ].join(','),
      );
    }
  }
  return rows.join('\n');
}

function toTestCaseCsv(rows: ITestCaseRow[], layout: ITestCaseExportLayout): string {
  const baseHeader = [
    'Test Case ID',
    'TC Platform',
    'TC Module',
    'TC Prefix',
    'Test Objective',
    'Priority',
    'Precondition',
    'Test Data',
    'Steps',
    'Expected Result',
    'Tags',
    'Area',
    'Describe',
    'File',
    'Status',
    'tcDocYamlError',
  ];
  const header = layout === 'single' ? ['Section', ...baseHeader].join(',') : baseHeader.join(',');
  const lines: string[] = [header];
  for (const r of rows) {
    const baseCells = [
      escapeCsvCell(r.testCaseId),
      escapeCsvCell(r.tcPlatformCode),
      escapeCsvCell(r.tcModuleCode),
      escapeCsvCell(r.tcIdPrefix),
      escapeCsvCell(r.testObjective),
      escapeCsvCell(r.priority),
      escapeCsvCell(r.precondition),
      escapeCsvCell(r.testData),
      escapeCsvCell(r.steps),
      escapeCsvCell(r.expectedResult),
      escapeCsvCell(r.tags),
      escapeCsvCell(r.area),
      escapeCsvCell(r.describe),
      escapeCsvCell(r.file),
      escapeCsvCell(r.status),
      escapeCsvCell(r.tcDocYamlError ?? ''),
    ];
    lines.push(
      layout === 'single'
        ? [escapeCsvCell(getTestCaseSectionLabel(r)), ...baseCells].join(',')
        : baseCells.join(','),
    );
  }
  return lines.join('\n');
}

function collectTestCaseRows(entries: SpecEntry[]): ITestCaseRow[] {
  const rows: ITestCaseRow[] = [];
  for (const e of entries) {
    const area = getArea(e.relativePath);
    for (const s of e.scenarios) {
      rows.push(buildTestCaseRow(e, s, area));
    }
  }
  return rows;
}

function toMarkdown(entries: SpecEntry[]): string {
  const lines: string[] = [
    '# Playwright E2E Test Scenarios',
    '',
    'Generated from `describe` and `test` blocks in `src/tests/**/*.spec.ts`.',
    '',
    '---',
    '',
  ];

  const byArea = groupByArea(entries);
  const areaOrder = ['homepage', 'docs', 'navigation', 'template', 'snapshot'];

  const emitSpecTable = (spec: SpecEntry): void => {
    const fileLabel = spec.relativePath.replace(/\.spec\.ts$/, '');
    lines.push(`### ${spec.describe}`);
    lines.push('');
    lines.push(`**File:** \`${fileLabel}.spec.ts\``);
    lines.push('');
    if (spec.scenarios.length === 0) {
      lines.push('*No test scenarios (e.g. only hooks).*');
      lines.push('');
      return;
    }
    lines.push('| # | Scenario | Status | Tags |');
    lines.push('|---|----------|--------|------|');
    spec.scenarios.forEach((s, i) => {
      const status = s.skipped ? '⏭️ Skipped' : '✅';
      const tagsCell = s.tags.length ? s.tags.join(', ') : '—';
      lines.push(`| ${i + 1} | ${s.name} | ${status} | ${tagsCell} |`);
    });
    lines.push('');
  };

  for (const area of areaOrder) {
    const specs = byArea.get(area);
    if (!specs?.length) continue;
    const areaTitle = area
      .split(/[-_]/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
    lines.push(`## ${areaTitle}`);
    lines.push('');
    for (const spec of specs) {
      emitSpecTable(spec);
    }
  }

  for (const [area, specs] of byArea) {
    if (areaOrder.includes(area)) continue;
    lines.push(`## ${area}`);
    lines.push('');
    for (const spec of specs) {
      emitSpecTable(spec);
    }
  }

  lines.push('---');
  lines.push('');
  lines.push(
    `*Total: ${entries.length} spec file(s), ${entries.reduce(
      (n, e) => n + e.scenarios.length,
      0,
    )} scenario(s).*`,
  );

  return lines.join('\n');
}

function getReportSubdir(options: CliOptions): string {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10);
  if (options.tags.length === 0) return dateStr;
  const suffix = options.tags
    .map((t) => t.replace(/^@/, ''))
    .sort()
    .join('-');
  return `${dateStr}_${suffix}`;
}

function getReportFilename(options: CliOptions, ext: 'md' | 'csv'): string {
  if (options.tags.length === 0) return `scenarios-all.${ext}`;
  const suffix = options.tags
    .map((t) => t.replace(/^@/, ''))
    .sort()
    .join('-');
  return `scenarios-${suffix}.${ext}`;
}

function ensureDir(dir: string): void {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

const BASE_XLSX_COL_DEFS: Partial<ExcelJS.Column>[] = [
  { header: 'Test Case ID', key: 'testCaseId', width: 14 },
  { header: 'TC Platform', key: 'tcPlatformCode', width: 12 },
  { header: 'TC Module', key: 'tcModuleCode', width: 12 },
  { header: 'TC Prefix', key: 'tcIdPrefix', width: 14 },
  { header: 'Test Objective', key: 'testObjective', width: 42 },
  { header: 'Priority', key: 'priority', width: 10 },
  { header: 'Precondition', key: 'precondition', width: 28 },
  { header: 'Test Data', key: 'testData', width: 18 },
  { header: 'Steps', key: 'steps', width: 36 },
  { header: 'Expected Result', key: 'expectedResult', width: 28 },
  { header: 'Tags', key: 'tags', width: 24 },
  { header: 'Area', key: 'area', width: 10 },
  { header: 'Describe', key: 'describe', width: 28 },
  { header: 'File', key: 'file', width: 36 },
  { header: 'Status', key: 'status', width: 10 },
  { header: 'tcDocYamlError', key: 'tcDocYamlError', width: 24 },
];

const PRIORITY_COL_SINGLE_LAYOUT = 7;
const PRIORITY_COL_MULTI_LAYOUT = 6;

function baseRowCellsForXlsx(r: ITestCaseRow): Record<string, string> {
  return {
    testCaseId: r.testCaseId,
    tcPlatformCode: r.tcPlatformCode,
    tcModuleCode: r.tcModuleCode,
    tcIdPrefix: r.tcIdPrefix,
    testObjective: r.testObjective,
    priority: r.priority,
    precondition: r.precondition,
    testData: r.testData,
    steps: r.steps,
    expectedResult: r.expectedResult,
    tags: r.tags,
    area: r.area,
    describe: r.describe,
    file: r.file,
    status: r.status,
    tcDocYamlError: r.tcDocYamlError ?? '',
  };
}
const FILL_LOW_GREY: ExcelJS.Fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FFD3D3D3' },
};
const FILL_MEDIUM_YELLOW: ExcelJS.Fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FFFFFF99' },
};
const FILL_HIGH_RED: ExcelJS.Fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FFFF9999' },
};

function fillPriorityCell(cell: ExcelJS.Cell, priority: string): void {
  const p = priority.trim();
  if (p === 'Low') cell.fill = FILL_LOW_GREY;
  else if (p === 'Medium') cell.fill = FILL_MEDIUM_YELLOW;
  else if (p === 'High') cell.fill = FILL_HIGH_RED;
}

async function writeTestCaseXlsx(
  rows: ITestCaseRow[],
  outPath: string,
  layout: ITestCaseExportLayout,
): Promise<void> {
  const workbook = new ExcelJS.Workbook();

  if (layout === 'single') {
    const sorted = [...rows].sort((a, b) => {
      const sa = getTestCaseSectionLabel(a);
      const sb = getTestCaseSectionLabel(b);
      const c = sa.localeCompare(sb);
      if (c !== 0) return c;
      const idc = a.testCaseId.localeCompare(b.testCaseId);
      if (idc !== 0) return idc;
      return a.file.localeCompare(b.file);
    });
    const colDefs: Partial<ExcelJS.Column>[] = [
      { header: 'Section', key: 'section', width: 28 },
      ...BASE_XLSX_COL_DEFS,
    ];
    const ws = workbook.addWorksheet('Test cases', {
      views: [{ state: 'frozen', ySplit: 1 }],
    });
    ws.columns = colDefs;
    for (const r of sorted) {
      const row = ws.addRow({
        section: getTestCaseSectionLabel(r),
        ...baseRowCellsForXlsx(r),
      });
      fillPriorityCell(row.getCell(PRIORITY_COL_SINGLE_LAYOUT), r.priority);
    }
    await workbook.xlsx.writeFile(outPath);
    return;
  }

  const bySheet = new Map<string, ITestCaseRow[]>();
  for (const r of rows) {
    const label = getTestCaseSectionLabel(r);
    const key = sanitizeExcelSheetName(label);
    if (!bySheet.has(key)) bySheet.set(key, []);
    bySheet.get(key)!.push(r);
  }

  const keysSorted = [...bySheet.keys()].sort((a, b) => {
    if (a === 'Other') return 1;
    if (b === 'Other') return -1;
    return a.localeCompare(b);
  });

  for (const key of keysSorted) {
    const ws = workbook.addWorksheet(key, {
      views: [{ state: 'frozen', ySplit: 1 }],
    });
    ws.columns = BASE_XLSX_COL_DEFS;
    for (const r of bySheet.get(key)!) {
      const row = ws.addRow(baseRowCellsForXlsx(r));
      fillPriorityCell(row.getCell(PRIORITY_COL_MULTI_LAYOUT), r.priority);
    }
  }

  await workbook.xlsx.writeFile(outPath);
}

async function main(): Promise<void> {
  const options = parseArgs();

  const relativePaths = findSpecFiles(TESTS_DIR, TESTS_DIR);
  let entries: SpecEntry[] = [];

  for (const rel of relativePaths) {
    try {
      const entry = parseSpecFile(rel);
      if (entry) entries.push(entry);
    } catch (err) {
      console.error(`Error parsing ${rel}:`, err);
    }
  }

  if (!options.modeAll && options.tags.length > 0) {
    entries = filterByTags(entries, options.tags);
  }

  const totalSpecs = entries.length;
  const totalScenarios = entries.reduce((n, e) => n + e.scenarios.length, 0);

  const testCaseRows = collectTestCaseRows(entries);

  const useReportFolder =
    options.modeAll ||
    options.format === 'csv' ||
    options.tags.length > 0 ||
    options.testCaseExport;

  if (options.testCaseExport) {
    const reportBase = path.join(PROJECT_ROOT, options.outDir);
    const subdir = getReportSubdir(options);
    const reportDir = path.join(reportBase, subdir);
    ensureDir(reportDir);
    const csvPath = path.join(reportDir, 'test-cases.csv');
    const xlsxPath = path.join(reportDir, 'test-cases.xlsx');
    fs.writeFileSync(csvPath, toTestCaseCsv(testCaseRows, options.testCaseExportLayout), 'utf8');
    console.log(`Written: ${csvPath}`);
    await writeTestCaseXlsx(testCaseRows, xlsxPath, options.testCaseExportLayout);
    console.log(`Written: ${xlsxPath}`);
    console.log(`Specs: ${totalSpecs}, Scenarios: ${totalScenarios}`);
    return;
  }

  if (!useReportFolder) {
    const md = toMarkdown(entries);
    fs.writeFileSync(DEFAULT_OUTPUT_FILE, md, 'utf8');
    console.log(`Written: ${DEFAULT_OUTPUT_FILE}`);
    console.log(`Specs: ${totalSpecs}, Scenarios: ${totalScenarios}`);
    return;
  }

  const reportBase = path.join(PROJECT_ROOT, options.outDir);
  const subdir = getReportSubdir(options);
  const reportDir = path.join(reportBase, subdir);
  ensureDir(reportDir);

  if (options.format === 'md' || options.modeAll) {
    const md = toMarkdown(entries);
    const mdName = getReportFilename(options, 'md');
    const mdPath = path.join(reportDir, mdName);
    fs.writeFileSync(mdPath, md, 'utf8');
    console.log(`Written: ${mdPath}`);
  }

  if (options.format === 'csv') {
    const csvName = getReportFilename(options, 'csv');
    const csvPath = path.join(reportDir, csvName);
    const csvContent =
      options.csvVariant === 'test-case'
        ? toTestCaseCsv(testCaseRows, options.testCaseExportLayout)
        : toLegacyCsv(entries);
    fs.writeFileSync(csvPath, csvContent, 'utf8');
    console.log(`Written: ${csvPath}`);
  }

  console.log(`Specs: ${totalSpecs}, Scenarios: ${totalScenarios}`);
  if (options.tags.length > 0 && !options.modeAll) {
    console.log(`Filtered by tags: ${options.tags.join(', ')}`);
  }
}

void main();

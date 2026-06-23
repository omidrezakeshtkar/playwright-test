/**
 * Shared parsing for TC-* titles, tc-doc YAML blocks, priority tags, and sheet labels.
 * Extend TC_PREFIX_SHEET_LABELS when you add new platform-module codes to your suite.
 */

import { parse as parseYaml } from 'yaml';

export const TC_TITLE_RE = /^TC-([A-Z]{2})-([A-Z]{2})-(\d{3})\s+(.+)$/;

export interface ITcDocFields {
  precondition: string;
  testData: string;
  steps: string;
  expected: string;
  objective?: string;
  tcDocYamlError?: string;
}

export interface IParsedTcTitle {
  testCaseId: string;
  platformCode: string;
  moduleCode: string;
  testCaseNumber: string;
  idPrefix: string;
  objectiveFromTitle: string;
}

/** Display names for test-case Section column and/or multi-sheet Excel tab names. */
export const TC_PREFIX_SHEET_LABELS: Record<string, string> = {
  'PW-HP': 'Playwright-Homepage',
  'PW-DO': 'Playwright-Docs',
  'PW-NV': 'Playwright-Navigation',
  'PW-SN': 'Playwright-Snapshot',
  'PW-TM': 'Playwright-Template',
};

export function parseTcTitle(title: string): IParsedTcTitle | null {
  const m = title.trim().match(TC_TITLE_RE);
  if (!m) return null;
  const platformCode = m[1];
  const moduleCode = m[2];
  const testCaseNumber = m[3];
  const objectiveFromTitle = m[4].trim();
  const idPrefix = `${platformCode}-${moduleCode}`;
  return {
    testCaseId: `TC-${platformCode}-${moduleCode}-${testCaseNumber}`,
    platformCode,
    moduleCode,
    testCaseNumber,
    idPrefix,
    objectiveFromTitle,
  };
}

export function extractTcDocBeforeTest(
  content: string,
  testMatchStartIndex: number,
): ITcDocFields | null {
  const before = content.slice(0, testMatchStartIndex);
  const closeIdx = before.lastIndexOf('*/');
  if (closeIdx === -1) return null;
  const afterClose = content.slice(closeIdx + 2, testMatchStartIndex);
  if (!/^\s*$/.test(afterClose)) return null;

  const openIdx = before.lastIndexOf('/*', closeIdx);
  if (openIdx === -1) return null;

  const inner = content.slice(openIdx + 2, closeIdx);
  const trimmed = inner.trimStart();
  if (!trimmed.startsWith('tc-doc')) return null;

  const yamlPart = trimmed
    .slice('tc-doc'.length)
    .replace(/^\s*\r?\n?/, '')
    .trimEnd();

  try {
    const doc = parseYaml(yamlPart) as Record<string, unknown> | null;
    if (!doc || typeof doc !== 'object') {
      return { precondition: '', testData: '', steps: '', expected: '' };
    }

    const str = (v: unknown) => (v === null || v === undefined ? '' : String(v).trim());

    const out: ITcDocFields = {
      precondition: str(doc.precondition),
      testData: str(doc.testData),
      steps: str(doc.steps),
      expected: str(doc.expected),
    };
    if (doc.objective !== undefined) {
      out.objective = str(doc.objective);
    }
    return out;
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'YAML parse error';
    return {
      precondition: '',
      testData: '',
      steps: '',
      expected: '',
      tcDocYamlError: msg,
    };
  }
}

export function priorityFromTags(tags: string[]): string {
  if (tags.includes('@priority-high')) return 'High';
  if (tags.includes('@priority-medium')) return 'Medium';
  if (tags.includes('@priority-low')) return 'Low';
  return '';
}

export function sanitizeExcelSheetName(name: string): string {
  const invalid = /[\\/*?:[\]]/g;
  const s = name.replace(invalid, '-').trim().slice(0, 31);
  return s.length > 0 ? s : 'Sheet';
}

export interface ITestCaseRow {
  testCaseId: string;
  testObjective: string;
  priority: string;
  precondition: string;
  testData: string;
  steps: string;
  expectedResult: string;
  tags: string;
  area: string;
  describe: string;
  file: string;
  status: string;
  rawTitle: string;
  tcPlatformCode: string;
  tcModuleCode: string;
  tcIdPrefix: string;
  tcDocYamlError?: string;
}

function titleCaseFolder(folder: string): string {
  return folder
    .split(/[-_]/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join('-');
}

export function getTestCaseSectionLabel(row: ITestCaseRow): string {
  if (row.tcIdPrefix) {
    return TC_PREFIX_SHEET_LABELS[row.tcIdPrefix] ?? row.tcIdPrefix;
  }
  if (row.area) {
    return titleCaseFolder(row.area);
  }
  return 'Other';
}

export interface ISpecScenarioInput {
  name: string;
  skipped: boolean;
  tags: string[];
  tcDoc: ITcDocFields | null;
}

export interface ISpecEntryInput {
  relativePath: string;
  describe: string;
  scenarios: ISpecScenarioInput[];
}

export function buildTestCaseRow(
  entry: ISpecEntryInput,
  scenario: ISpecScenarioInput,
  areaTopFolder: string,
): ITestCaseRow {
  const parsed = parseTcTitle(scenario.name);
  const tcDoc = scenario.tcDoc;
  const objective = tcDoc?.objective?.trim() || parsed?.objectiveFromTitle || scenario.name.trim();

  return {
    testCaseId: parsed?.testCaseId ?? '',
    testObjective: objective,
    priority: priorityFromTags(scenario.tags),
    precondition: tcDoc?.precondition ?? '',
    testData: tcDoc?.testData ?? '',
    steps: tcDoc?.steps ?? '',
    expectedResult: tcDoc?.expected ?? '',
    tags: scenario.tags.join(';'),
    area: areaTopFolder,
    describe: entry.describe,
    file: entry.relativePath,
    status: scenario.skipped ? 'Skipped' : 'Active',
    rawTitle: scenario.name,
    tcPlatformCode: parsed?.platformCode ?? '',
    tcModuleCode: parsed?.moduleCode ?? '',
    tcIdPrefix: parsed?.idPrefix ?? '',
    tcDocYamlError: tcDoc?.tcDocYamlError,
  };
}

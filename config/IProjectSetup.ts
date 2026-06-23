/**
 * Shape of config/project-setup.json — setup marker for GETTING_STARTED / agents.
 * Do not store secrets here; use config/local.js and CI env vars.
 */
export interface IProjectSetupProfile {
  projectName?: string;
  shortDescription?: string;
  applicationUnderTest?: string;
  appUrl?: string;
  localDevUrl?: string | null;
  frontendRoot?: string | null;
  frontendStack?: string;
  authRequired?: boolean;
  authNotes?: string | null;
  testAreas?: string[];
  playwrightTags?: string[];
  tcIdPrefixes?: Record<string, string>;
  stableFixturePrefix?: string | null;
  seedNotes?: string | null;
}

export interface IProjectSetup {
  setupVersion: number;
  setupComplete: boolean;
  completedAt: string | null;
  note?: string;
  specializedBy?: 'cursor-agent' | 'claude-code' | 'human' | string;
  profile?: IProjectSetupProfile;
}

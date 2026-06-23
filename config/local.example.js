/**
 * Copy this file to `config/local.js` for machine-specific overrides (not committed).
 *
 *   cp config/local.example.js config/local.js
 *
 * The `config` package merges: default.js → {NODE_ENV}.js → local.js → PW_E2E_* env vars.
 */
/** @type { import("./IConfig").DefaultConfig } */
const config = {
  environment: 'development',
  app: {
    url: 'http://localhost:3000',
    frontendRoot: '../your-app',
  },
};

module.exports = config;

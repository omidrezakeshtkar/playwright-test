const { execSync } = require('child_process');
const path = require('path');

process.env.NODE_CONFIG_DIR = path.join(__dirname);
const config = require('config');

const url = config.get('app').url;

execSync(`npx playwright codegen ${url}`, { stdio: 'inherit' });

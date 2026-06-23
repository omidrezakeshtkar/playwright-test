import { exec } from 'child_process';

const config = require('./default.js');

const run = (): void => {
  const customTypes = getCustomTypes(config);

  const cevArgs = Object.entries(customTypes).reduce(
    (accumulator, [pathKey, type]) => `${accumulator} -k ${pathKey}=${type}`,
    '',
  );

  exec(
    `cev --prefix PW_E2E ${cevArgs} config/custom-environment-variables.json`,
    (err, stdout, stderr) => {
      if (stderr) {
        console.error(stderr);
      }
      if (stdout) {
        console.log(stdout);
      }
      if (err) {
        console.error(err);
      }
    },
  );
};

const getCustomTypes = (
  obj: Record<string, unknown>,
  pathKey = '',
): Record<string, 'boolean' | 'number'> => {
  let customTypes: Record<string, 'boolean' | 'number'> = {};
  Object.entries(obj).forEach(([key, value]) => {
    if (value === null || value === undefined) {
      return;
    }
    const currentPath = pathKey ? `${pathKey}.${key}` : key;
    switch (typeof value) {
      case 'boolean':
        customTypes[currentPath] = 'boolean';
        break;
      case 'number':
        customTypes[currentPath] = 'number';
        break;
      case 'object':
        customTypes = {
          ...customTypes,
          ...getCustomTypes(value as Record<string, unknown>, currentPath),
        };
        break;
      default:
        break;
    }
  });

  return customTypes;
};

run();

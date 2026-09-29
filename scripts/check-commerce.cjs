// Compatibility entry point. The maintained browser suite starts isolated demo state.
const { spawnSync } = require('node:child_process');
console.log('Running the maintained Playwright commerce suite (npm run test:e2e).');
const result = spawnSync('npm', ['run', 'test:e2e'], { stdio: 'inherit', cwd: require('node:path').resolve(__dirname, '..') });
process.exitCode = result.status ?? 1;

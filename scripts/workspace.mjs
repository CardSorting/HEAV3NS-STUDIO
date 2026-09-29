#!/usr/bin/env node
import { access, readFile, rm, lstat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
const root = process.cwd();
const command = process.argv[2] || 'doctor';
const manifest = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
if (manifest.name !== 'heav3ns-esoteric-surface')
  throw new Error('Run workspace tools from the HEAV3NS app root.');
async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}
async function owner(file) {
  try {
    const pid = Number(await readFile(file, 'utf8'));
    if (!Number.isSafeInteger(pid) || pid < 1) return 'unknown';
    try {
      process.kill(pid, 0);
      return `running (${pid})`;
    } catch (e) {
      return e.code === 'ESRCH' ? `stale (${pid})` : `unknown (${pid})`;
    }
  } catch {
    return 'unlocked';
  }
}
const stores = [
  process.env.COMMERCE_STATE_DIR,
  '.commerce-state/demo',
  '.commerce-state/supabase',
].filter(Boolean);
if (command === 'doctor') {
  const pkg = JSON.parse(await readFile('package.json', 'utf8'));
  console.log(
    `HEAV3NS workspace\nNode ${process.version}\nNext ${pkg.dependencies.next} / React ${pkg.dependencies.react}`,
  );
  for (const file of [
    'BroccoliDB/dist/index.js',
    'BROCCOLIQUEUE/dist/index.js',
    'supabase/migrations/202609290001_commerce.sql',
    'supabase/migrations/202609290002_commerce_queries.sql',
    'supabase/migrations/202609290003_commerce_concurrency.sql',
  ])
    console.log(`${(await exists(file)) ? 'OK' : 'MISSING'} ${file}`);
  for (const store of stores)
    console.log(`State ${store}: ${await owner(path.join(store, 'commerce.lock'))}`);
  console.log(
    `Environment: ${(await exists('.env.local')) ? '.env.local exists (values not read)' : 'no .env.local; development demo is available'}`,
  );
  console.log(
    `Build cache: ${(await exists('.next')) ? 'present' : 'not built'}\nCommands: npm run check | npm run build | npm run test:e2e`,
  );
  console.log(
    'clean removes only .next and TypeScript cache; state, artifacts, source, and sibling repositories are preserved.',
  );
} else if (command === 'clean') {
  for (const store of stores) {
    const status = await owner(path.join(store, 'commerce.lock'));
    if (status.startsWith('running') || status.startsWith('unknown'))
      throw new Error(`Stop the commerce owner before cleaning: ${status}`);
  }
  if (await exists('.next/dev/lock'))
    throw new Error('A Next dev lock exists. Stop the dev server before cleaning.');
  for (const name of ['.next', 'tsconfig.tsbuildinfo']) {
    const target = path.join(root, name);
    if (!(await exists(target))) continue;
    if ((await lstat(target)).isSymbolicLink())
      throw new Error(`Refusing to follow a cache symlink: ${name}`);
    if (process.argv.includes('--dry-run')) console.log(`Would remove ${name}`);
    else {
      await rm(target, { recursive: true, force: true });
      console.log(`Removed generated cache ${name}`);
    }
  }
} else throw new Error('Use doctor or clean [--dry-run].');

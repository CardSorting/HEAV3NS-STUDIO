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
if (command === 'doctor') {
  const pkg = JSON.parse(await readFile('package.json', 'utf8'));
  console.log(
    `HEAV3NS workspace\nNode ${process.version}\nNext ${pkg.dependencies.next} / React ${pkg.dependencies.react}`,
  );
  console.log(
    `Environment: ${(await exists('.env.local')) ? '.env.local exists (values not read)' : 'no .env.local; standard local development'}`,
  );
  console.log(
    `Build cache: ${(await exists('.next')) ? 'present' : 'not built'}\nCommands: npm run check | npm run build | npm run test:e2e`,
  );
  console.log(
    'clean-dev removes .next and TypeScript cache while preserving static exports; clean also removes out/.',
  );
} else if (command === 'clean-dev') {
  if (await exists('.next/dev/lock')) {
    try {
      const lockData = JSON.parse(await readFile('.next/dev/lock', 'utf8'));
      if (lockData?.pid) {
        process.kill(lockData.pid, 0);
        throw new Error(
          `A Next dev server is actively running (PID ${lockData.pid}). Stop it before cleaning.`,
        );
      }
    } catch (e) {
      if (e.code !== 'ESRCH') throw e;
    }
  }
  for (const name of ['.next', 'tsconfig.tsbuildinfo']) {
    const target = path.join(root, name);
    if (!(await exists(target))) continue;
    if ((await lstat(target)).isSymbolicLink())
      throw new Error(`Refusing to follow a cache symlink: ${name}`);
    if (process.argv.includes('--dry-run')) console.log(`Would remove ${name}`);
    else {
      await rm(target, { recursive: true, force: true });
      console.log(`Removed generated dev cache ${name}`);
    }
  }
} else if (command === 'clean') {
  if (await exists('.next/dev/lock')) {
    try {
      const lockData = JSON.parse(await readFile('.next/dev/lock', 'utf8'));
      if (lockData?.pid) {
        process.kill(lockData.pid, 0);
        throw new Error(
          `A Next dev server is actively running (PID ${lockData.pid}). Stop it before cleaning.`,
        );
      }
    } catch (e) {
      if (e.code !== 'ESRCH') throw e;
    }
  }
  for (const name of ['.next', 'out', 'tsconfig.tsbuildinfo']) {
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
} else throw new Error('Use doctor, clean-dev [--dry-run], or clean [--dry-run].');

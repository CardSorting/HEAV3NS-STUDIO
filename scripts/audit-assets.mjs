#!/usr/bin/env node
// Read-only curation report. Dynamic references may be missed; never deletes source assets.
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
async function files(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  return (
    await Promise.all(
      entries
        .filter((e) => !e.name.startsWith('.'))
        .map((e) => (e.isDirectory() ? files(path.join(dir, e.name)) : [path.join(dir, e.name)])),
    )
  ).flat();
}
const sources = (await Promise.all(['app', 'src', 'docs'].map(files)))
  .flat()
  .filter((f) => /\.(tsx?|css|md|json)$/.test(f));
const text = (await Promise.all(sources.map((f) => readFile(f, 'utf8')))).join('\n');
const assets = await Promise.all(
  (await files('public')).map(async (file) => ({
    file,
    bytes: (await stat(file)).size,
    protected: /^(OFL|LICENSE|NOTICE)/i.test(path.basename(file)),
    referenced: text.includes(file.replace(/^public/, '')) || text.includes(path.basename(file)),
  })),
);
console.log(
  `Public assets: ${assets.length}. Static references are advisory; dynamic references require human review.`,
);
for (const a of assets.sort((a, b) => b.bytes - a.bytes))
  console.log(
    `${a.protected ? 'license   ' : a.referenced ? 'referenced' : 'review    '} ${(a.bytes / 1024).toFixed(1).padStart(9)} KiB  ${a.file}`,
  );

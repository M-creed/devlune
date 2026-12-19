/**
 * Writes CHANGELOG.md from src/data/releases.ts so the repository changelog and
 * the site's /changelog page always describe the same releases.
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { releases, sectionLabels } from '../src/data/releases';

const lines: string[] = [
  '# Changelog',
  '',
  'All notable changes to this project are documented here. The format follows',
  '[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses',
  '[Semantic Versioning](https://semver.org/spec/v2.0.0.html).',
  '',
  'This file is generated from `src/data/releases.ts` by `npm run changelog`.',
  '',
];

for (const release of releases) {
  lines.push(`## [${release.version}] - ${release.date}`, '');
  if (release.title) lines.push(`**${release.title}**`, '');
  lines.push(release.summary, '');
  for (const section of release.sections) {
    lines.push(`### ${sectionLabels[section.type]}`, '');
    for (const item of section.items) lines.push(`- ${item}`);
    lines.push('');
  }
}

writeFileSync(resolve(process.cwd(), 'CHANGELOG.md'), `${lines.join('\n').trimEnd()}\n`);
console.log(`CHANGELOG.md: ${releases.length} release(s)`);

/**
 * Warns when a release in the changelog has no translated copy.
 *
 * The versions page shows the release notes in the reader's language by
 * rebuilding the entry from src/data/releases.ts, so a version added there is
 * translated everywhere at once. This check keeps that from being forgotten:
 * it prints the versions that still need translations and never fails the
 * build, because a missing translation must not block a deploy.
 */
import { releases } from '../src/data/releases';
import { changelogStrings } from '../src/i18n/ui-strings';

function main(): void {
  const translated = new Set(Object.keys(changelogStrings.ar));
  const missing: string[] = [];

  for (const release of releases) {
    const strings = [
      ...(release.title ? [release.title] : []),
      release.summary,
      ...release.sections.flatMap((section) => section.items),
    ];
    const absent = strings.filter((text) => !translated.has(text));
    if (absent.length > 0) {
      missing.push(`v${release.version} (${absent.length})`);
      for (const text of absent) console.warn(`  untranslated: ${text.slice(0, 90)}`);
    }
  }

  if (missing.length === 0) {
    console.log('release notes: every version has a translation');
    return;
  }
  console.warn(`release notes: no translation yet for ${missing.join(', ')}`);
}

main();

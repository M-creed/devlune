import { releases } from '../data/releases';
import type { ReleaseSection } from '../data/releases';

const SECTION_EMOJI: Record<ReleaseSection['type'], string> = {
  added: '✨',
  changed: '🔧',
  fixed: '🐛',
  security: '🔒',
  known: '⚠️',
};

/**
 * The release notes for a published tag, written in the reader's language.
 *
 * GitHub publishes the notes in English, so the site cannot translate them on
 * the fly. Instead the notes live in `src/data/releases.ts` — the same source
 * that generates CHANGELOG.md and the GitHub release body — and this rebuilds
 * that release as Markdown through the translator, so the versions page reads
 * in the chosen language without a second copy of the text.
 *
 * Returns null when the tag has no entry yet (a release published on GitHub
 * before its notes were added here), and the page then falls back to the
 * English notes from GitHub and says so.
 */
export function localizedReleaseNotes(
  tag: string,
  translate: (english: string) => string,
  labels: Record<ReleaseSection['type'], string>,
): string | null {
  const version = tag.trim().replace(/^v/i, '');
  const release = releases.find((item) => item.version === version);
  if (!release) return null;

  const parts: string[] = [];
  if (release.title) parts.push(`**${translate(release.title)}**`);
  parts.push(translate(release.summary));

  for (const section of release.sections) {
    const heading = `${SECTION_EMOJI[section.type]} ${labels[section.type]}`;
    const items = section.items.map((item) => `- ${translate(item)}`).join('\n');
    parts.push(`### ${heading}\n\n${items}`);
  }

  return parts.join('\n\n');
}

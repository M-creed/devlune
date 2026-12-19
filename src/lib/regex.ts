export interface RegexMatch {
  index: number;
  value: string;
  groups: (string | undefined)[];
  named: Record<string, string | undefined>;
}

export type RegexResult =
  | { ok: true; matches: RegexMatch[]; truncated: boolean; durationMs: number; warning?: string }
  | { ok: false; error: string };

export const MAX_PATTERN_LENGTH = 1_000;
export const MAX_TEXT_LENGTH = 100_000;
export const MAX_MATCHES = 500;
const VALID_FLAGS = 'gimsuy';

export interface RunOptions {
  maxMatches?: number;
}

/** Rejects flag characters a JavaScript RegExp would not accept. */
export function validateFlags(flags: string): string | null {
  for (const flag of flags) {
    if (!VALID_FLAGS.includes(flag))
      return `Unknown flag "${flag}". Supported flags are g, i, m, s, u and y.`;
  }
  if (new Set(flags).size !== flags.length) return 'Each flag can only be used once.';
  return null;
}

/**
 * Heuristic for patterns that can backtrack catastrophically, such as (a+)+b.
 * This is a warning, not a guarantee: the worker timeout is the real guard.
 */
export function looksRisky(pattern: string): boolean {
  return (
    /\([^()]*[+*][^()]*\)[+*{]/.test(pattern) ||
    /(\.\*){2,}/.test(pattern) ||
    /\([^()]*\|[^()]*\)[+*]/.test(pattern)
  );
}

export function runRegex(
  pattern: string,
  flags: string,
  text: string,
  options: RunOptions = {},
): RegexResult {
  if (!pattern) return { ok: false, error: 'Enter a regular expression first.' };
  if (pattern.length > MAX_PATTERN_LENGTH) {
    return { ok: false, error: `The pattern is longer than ${MAX_PATTERN_LENGTH} characters.` };
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return {
      ok: false,
      error: `The test text is ${text.length.toLocaleString()} characters. The limit is ${MAX_TEXT_LENGTH.toLocaleString()} so the page stays responsive.`,
    };
  }
  const flagError = validateFlags(flags);
  if (flagError) return { ok: false, error: flagError };

  let regex: RegExp;
  try {
    regex = new RegExp(pattern, flags.includes('g') ? flags : `${flags}g`);
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'Invalid regular expression.',
    };
  }

  const limit = options.maxMatches ?? MAX_MATCHES;
  const matches: RegexMatch[] = [];
  const started = performance.now();

  try {
    for (const match of text.matchAll(regex)) {
      matches.push({
        index: match.index ?? 0,
        value: match[0],
        groups: match.slice(1),
        named: { ...(match.groups ?? {}) },
      });
      if (matches.length >= limit) break;
    }
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'The pattern failed to run.',
    };
  }

  const durationMs = Math.round((performance.now() - started) * 10) / 10;
  return {
    ok: true,
    matches,
    truncated: matches.length >= limit,
    durationMs,
    ...(looksRisky(pattern)
      ? {
          warning:
            'This pattern contains nested quantifiers, which can be very slow on long input.',
        }
      : {}),
  };
}

export interface HighlightSegment {
  text: string;
  match: boolean;
}

/** Splits text into alternating plain and matched segments for highlighting. */
export function highlight(text: string, matches: RegexMatch[]): HighlightSegment[] {
  const segments: HighlightSegment[] = [];
  let cursor = 0;
  for (const match of matches) {
    if (match.index < cursor) continue;
    if (match.index > cursor)
      segments.push({ text: text.slice(cursor, match.index), match: false });
    segments.push({ text: match.value, match: true });
    cursor = match.index + Math.max(match.value.length, 0);
    if (match.value.length === 0) {
      // Zero-length match: step one character forward to avoid an infinite loop.
      if (cursor < text.length) {
        segments.push({ text: text[cursor] ?? '', match: false });
        cursor += 1;
      }
    }
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor), match: false });
  return segments;
}

import type { ReactNode } from 'react';

/**
 * A deliberately small Markdown reader for release notes.
 *
 * The notes come from GitHub as plain text. Rendering them with a full parser
 * would mean shipping one to every visitor for three constructs, so this
 * handles the ones the notes actually use: headings, bullets, fenced code,
 * inline code and bold.
 */

/** Section names the release notes use, so every version reads the same. */
const SECTION_LABELS: Array<[RegExp, string]> = [
  [/^added$/i, '✨ Added'],
  [/^changed$/i, '🔧 Changed'],
  [/^fixed$/i, '🐛 Fixed'],
  [/^security$/i, '🔒 Security'],
  [/^known limitations$/i, '⚠️ Known limitations'],
  [/^deprecated$/i, '⚠️ Deprecated'],
  [/^removed$/i, '🗑️ Removed'],
];

const HAS_EMOJI = /^\p{Extended_Pictographic}/u;

/** Gives a plain section name the same emoji every release uses. */
export function normalizeLabel(text: string): string {
  const clean = text.trim();
  if (HAS_EMOJI.test(clean)) return clean;
  for (const [pattern, label] of SECTION_LABELS) {
    if (pattern.test(clean)) return label;
  }
  return clean;
}

export type InlineToken =
  | { type: 'text'; value: string }
  | { type: 'code'; value: string }
  | { type: 'strong'; value: string };

const INLINE_PATTERN = /(\*\*[^*]+\*\*|`[^`\n]+`)/g;

/** Splits a line of Markdown into plain, code and bold pieces. */
export function parseInline(text: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  for (const part of text.split(INLINE_PATTERN)) {
    if (!part) continue;
    if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) {
      tokens.push({ type: 'strong', value: part.slice(2, -2) });
    } else if (part.length > 2 && part.startsWith('`') && part.endsWith('`')) {
      tokens.push({ type: 'code', value: part.slice(1, -1) });
    } else {
      tokens.push({ type: 'text', value: part });
    }
  }
  return tokens;
}

export function renderInline(text: string): ReactNode[] {
  return parseInline(text).map((token, index) => {
    if (token.type === 'code') {
      return (
        <code
          key={index}
          className="rounded bg-surface-2 px-1 py-0.5 font-mono text-[0.92em] text-fg"
        >
          {token.value}
        </code>
      );
    }
    if (token.type === 'strong') {
      return (
        <strong key={index} className="font-semibold text-fg">
          {token.value}
        </strong>
      );
    }
    return token.value;
  });
}

/** Renders a Markdown document as a list of block nodes. */
export function renderMarkdown(markdown: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let bullets: string[] = [];
  let code: string[] = [];
  let inCode = false;

  const flushBullets = () => {
    if (bullets.length === 0) return;
    nodes.push(
      <ul key={`ul-${nodes.length}`} className="mt-1.5 list-disc space-y-1.5 pl-4">
        {bullets.map((item, index) => (
          <li key={index} className="text-[0.85rem] leading-relaxed text-muted">
            {renderInline(item)}
          </li>
        ))}
      </ul>,
    );
    bullets = [];
  };

  const flushCode = () => {
    nodes.push(
      <pre
        key={`pre-${nodes.length}`}
        className="mt-2 overflow-x-auto rounded-md border border-line bg-surface-2 p-3 font-mono text-[0.76rem] leading-relaxed text-fg-soft"
      >
        <code>{code.join('\n')}</code>
      </pre>,
    );
    code = [];
  };

  for (const raw of markdown.split('\n')) {
    const line = raw.trimEnd();

    if (line.trimStart().startsWith('```')) {
      if (inCode) {
        flushCode();
        inCode = false;
      } else {
        flushBullets();
        inCode = true;
      }
      continue;
    }

    if (inCode) {
      code.push(raw);
      continue;
    }

    if (!line.trim()) {
      flushBullets();
      continue;
    }

    if (line.startsWith('#### ')) {
      flushBullets();
      nodes.push(
        <h4 key={`h4-${nodes.length}`} className="h-sub mt-3">
          {renderInline(normalizeLabel(line.slice(5)))}
        </h4>,
      );
      continue;
    }

    if (line.startsWith('### ')) {
      flushBullets();
      nodes.push(
        <h3 key={`h3-${nodes.length}`} className="h-sub mt-4">
          {renderInline(normalizeLabel(line.slice(4)))}
        </h3>,
      );
      continue;
    }

    if (line.startsWith('## ') || line.startsWith('# ')) {
      flushBullets();
      nodes.push(
        <h3 key={`h3-${nodes.length}`} className="h-section mt-5">
          {renderInline(line.replace(/^#+\s+/, ''))}
        </h3>,
      );
      continue;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      bullets.push(line.slice(2));
      continue;
    }

    flushBullets();
    if (/^\*\*[^*]+\*\*$/.test(line.trim())) {
      nodes.push(
        <p key={`p-${nodes.length}`} className="mt-2 text-[0.9rem] font-semibold text-fg">
          {line.trim().slice(2, -2)}
        </p>,
      );
      continue;
    }
    nodes.push(
      <p key={`p-${nodes.length}`} className="mt-2 text-[0.85rem] leading-relaxed text-muted">
        {renderInline(line)}
      </p>,
    );
  }

  if (inCode) flushCode();
  flushBullets();
  return nodes;
}

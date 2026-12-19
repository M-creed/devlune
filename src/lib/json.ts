export interface JsonError {
  message: string;
  position?: number;
  line?: number;
  column?: number;
}

export type JsonResult<T> = { ok: true; value: T } | { ok: false; error: JsonError };

export const MAX_JSON_LENGTH = 2_000_000;

function positionToLineColumn(text: string, position: number): { line: number; column: number } {
  const safe = Math.max(0, Math.min(position, text.length));
  const before = text.slice(0, safe);
  const line = before.split('\n').length;
  const lastBreak = before.lastIndexOf('\n');
  const column = safe - lastBreak;
  return { line, column };
}

/**
 * Turns a native JSON.parse error into a readable message with a position.
 * V8 messages look like: "Unexpected token } in JSON at position 42" or
 * "Expected ',' or '}' after property value in JSON at position 42 (line 3 column 5)".
 */
export function describeJsonError(error: unknown, text: string): JsonError {
  const raw = error instanceof Error ? error.message : String(error);
  const positionMatch = /position (\d+)/.exec(raw);
  const position = positionMatch ? Number(positionMatch[1]) : undefined;

  let message = raw
    .replace(/ in JSON at position \d+.*$/, '')
    .replace(/^JSON\.parse: /, '')
    .replace(/^Unexpected token '?(.+?)'?.*$/, 'Unexpected character $1')
    .trim();
  if (!message) message = 'Invalid JSON.';

  if (position === undefined) return { message };
  const { line, column } = positionToLineColumn(text, position);
  return {
    message: `${message} at line ${line}, column ${column}.`,
    position,
    line,
    column,
  };
}

export function validateJson(text: string): JsonResult<unknown> {
  if (text.trim() === '') {
    return { ok: false, error: { message: 'Input is empty. Paste a JSON document first.' } };
  }
  if (text.length > MAX_JSON_LENGTH) {
    return {
      ok: false,
      error: {
        message: `Input is ${text.length.toLocaleString()} characters. The limit is ${MAX_JSON_LENGTH.toLocaleString()}.`,
      },
    };
  }
  try {
    return { ok: true, value: JSON.parse(text) as unknown };
  } catch (error) {
    return { ok: false, error: describeJsonError(error, text) };
  }
}

export function formatJson(
  text: string,
  indent: number | '\t',
  sortKeys = false,
): JsonResult<string> {
  const parsed = validateJson(text);
  if (!parsed.ok) return parsed;
  const value = sortKeys ? sortJsonKeys(parsed.value) : parsed.value;
  return { ok: true, value: JSON.stringify(value, null, indent) };
}

export function minifyJson(text: string): JsonResult<string> {
  const parsed = validateJson(text);
  if (!parsed.ok) return parsed;
  return { ok: true, value: JSON.stringify(parsed.value) };
}

export function sortJsonKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortJsonKeys);
  if (value && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>).sort(([a], [b]) =>
      a.localeCompare(b),
    );
    return Object.fromEntries(entries.map(([key, item]) => [key, sortJsonKeys(item)]));
  }
  return value;
}

export function jsonType(value: unknown): string {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

export interface JsonSummary {
  rootType: string;
  keys?: number;
  items?: number;
  depth: number;
  size: number;
}

export function summarizeJson(value: unknown, size: number): JsonSummary {
  const rootType = jsonType(value);
  const summary: JsonSummary = { rootType, depth: jsonDepth(value), size };
  if (Array.isArray(value)) summary.items = value.length;
  else if (value && typeof value === 'object') summary.keys = Object.keys(value).length;
  return summary;
}

export function jsonDepth(value: unknown): number {
  if (Array.isArray(value)) {
    return value.length === 0 ? 1 : 1 + Math.max(...value.map(jsonDepth));
  }
  if (value && typeof value === 'object') {
    const entries = Object.values(value as Record<string, unknown>);
    return entries.length === 0 ? 1 : 1 + Math.max(...entries.map(jsonDepth));
  }
  return 0;
}

export function byteSize(text: string): number {
  return new TextEncoder().encode(text).length;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

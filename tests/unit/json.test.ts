import { describe, expect, it } from 'vitest';
import {
  byteSize,
  formatBytes,
  formatJson,
  jsonDepth,
  minifyJson,
  sortJsonKeys,
  validateJson,
} from '../../src/lib/json';

describe('validateJson', () => {
  it('accepts valid objects, arrays and primitives', () => {
    expect(validateJson('{"a":1}').ok).toBe(true);
    expect(validateJson('[1,2,3]').ok).toBe(true);
    expect(validateJson('true').ok).toBe(true);
    expect(validateJson('null').ok).toBe(true);
    expect(validateJson('"text"').ok).toBe(true);
  });

  it('rejects empty input with a clear message', () => {
    const result = validateJson('   ');
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.message).toMatch(/empty/i);
  });

  it('reports a line and column for a trailing comma', () => {
    const result = validateJson('{\n  "a": 1,\n}');
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.line).toBe(3);
      expect(result.error.message).toMatch(/line 3/);
    }
  });

  it('rejects single quotes and unquoted keys', () => {
    expect(validateJson("{'a':1}").ok).toBe(false);
    expect(validateJson('{a:1}').ok).toBe(false);
  });

  it('enforces the size limit', () => {
    const huge = `"${'a'.repeat(2_000_001)}"`;
    expect(validateJson(huge).ok).toBe(false);
  });
});

describe('formatJson', () => {
  it('indents with the requested width', () => {
    const result = formatJson('{"a":1}', 2);
    expect(result.ok && result.value).toBe('{\n  "a": 1\n}');
  });

  it('supports tabs', () => {
    const result = formatJson('{"a":1}', '\t');
    expect(result.ok && result.value).toBe('{\n\t"a": 1\n}');
  });

  it('can sort keys recursively', () => {
    const result = formatJson('{"b":1,"a":{"d":2,"c":3}}', 2, true);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.indexOf('"a"')).toBeLessThan(result.value.indexOf('"b"'));
  });

  it('returns the parse error instead of output', () => {
    expect(formatJson('{', 2).ok).toBe(false);
  });
});

describe('minifyJson', () => {
  it('removes whitespace but keeps values', () => {
    const result = minifyJson('{\n  "a": [1, 2],\n  "b": "text"\n}');
    expect(result.ok && result.value).toBe('{"a":[1,2],"b":"text"}');
  });

  it('refuses invalid input', () => {
    expect(minifyJson('{"a":}').ok).toBe(false);
  });
});

describe('helpers', () => {
  it('sorts keys without touching arrays', () => {
    expect(sortJsonKeys({ b: 1, a: [3, 2] })).toEqual({ a: [3, 2], b: 1 });
  });

  it('measures depth', () => {
    expect(jsonDepth({ a: { b: { c: 1 } } })).toBe(3);
    expect(jsonDepth([])).toBe(1);
    expect(jsonDepth(1)).toBe(0);
  });

  it('formats byte sizes', () => {
    expect(formatBytes(512)).toBe('512 B');
    expect(formatBytes(2048)).toBe('2.0 KB');
    expect(formatBytes(3 * 1024 * 1024)).toBe('3.00 MB');
    expect(byteSize('abc')).toBe(3);
  });
});

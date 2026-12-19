import { describe, expect, it } from 'vitest';
import { generateUuids, inspectUuid } from '../../src/lib/uuid';
import { generatePassword, passwordEntropyBits, poolFor, randomInt } from '../../src/lib/password';
import { parseColor, toHex, toHsl, toRgb } from '../../src/lib/color';
import { describeDate, fromDateInput, fromTimestamp } from '../../src/lib/timestamp';
import { generateLorem } from '../../src/lib/lorem';
import { hashText } from '../../src/lib/hash';

describe('uuid', () => {
  it('generates valid version 4 UUIDs', () => {
    const values = generateUuids(20);
    expect(values).toHaveLength(20);
    for (const value of values) {
      expect(inspectUuid(value)).toMatchObject({ valid: true, version: 4 });
    }
  });

  it('generates unique values', () => {
    expect(new Set(generateUuids(100)).size).toBe(100);
  });

  it('rejects malformed values with a reason', () => {
    expect(inspectUuid('').valid).toBe(false);
    expect(inspectUuid('1234').valid).toBe(false);
    expect(inspectUuid('f47ac10b58cc4372a5670e02b2c3d479').valid).toBe(false);
  });
});

describe('password', () => {
  const options = {
    length: 24,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: false,
    excludeAmbiguous: false,
  };

  it('respects the requested length', () => {
    expect(generatePassword(options)).toHaveLength(24);
  });

  it('uses only the selected character sets', () => {
    const value = generatePassword({ ...options, uppercase: false, numbers: false });
    expect(value).toMatch(/^[a-z!@#$%^&*()\-_=+[\]{};:,.?/]+$/);
  });

  it('includes at least one character from every selected set', () => {
    for (let attempt = 0; attempt < 25; attempt += 1) {
      const value = generatePassword({ ...options, symbols: true, length: 4 });
      expect(/[A-Z]/.test(value)).toBe(true);
      expect(/[a-z]/.test(value)).toBe(true);
      expect(/[0-9]/.test(value)).toBe(true);
      expect(/[^A-Za-z0-9]/.test(value)).toBe(true);
    }
  });

  it('excludes ambiguous characters when asked', () => {
    const pool = poolFor({ ...options, excludeAmbiguous: true, symbols: false });
    expect(pool).not.toContain('O');
    expect(pool).not.toContain('0');
    expect(pool).not.toContain('l');
    expect(pool).not.toContain('1');
  });

  it('refuses an empty character set', () => {
    expect(() =>
      generatePassword({
        length: 10,
        uppercase: false,
        lowercase: false,
        numbers: false,
        symbols: false,
        excludeAmbiguous: false,
      }),
    ).toThrow();
  });

  it('computes entropy from length and pool size', () => {
    expect(passwordEntropyBits(0, 62)).toBe(0);
    expect(passwordEntropyBits(10, 1)).toBe(0);
    expect(passwordEntropyBits(20, 62)).toBeGreaterThan(100);
  });

  it('randomInt stays in range', () => {
    for (let attempt = 0; attempt < 200; attempt += 1) {
      const value = randomInt(10);
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(10);
    }
  });
});

describe('color', () => {
  it('parses six-digit hex', () => {
    const result = parseColor('#4f46e5');
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toMatchObject({ r: 79, g: 70, b: 229, a: 1 });
  });

  it('parses shorthand hex and alpha', () => {
    const result = parseColor('#fff8');
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.a).toBeCloseTo(0.533, 2);
  });

  it('parses rgb and hsl', () => {
    expect(parseColor('rgb(79, 70, 229)').ok).toBe(true);
    const hsl = parseColor('hsl(243, 75%, 59%)');
    expect(hsl.ok).toBe(true);
    if (hsl.ok) expect(hsl.value.b).toBeGreaterThan(200);
  });

  it('rejects out-of-range channels', () => {
    expect(parseColor('rgb(300, 0, 0)').ok).toBe(false);
    expect(parseColor('#12').ok).toBe(false);
    expect(parseColor('').ok).toBe(false);
  });

  it('converts back to hex and hsl', () => {
    const result = parseColor('#4f46e5');
    if (!result.ok) throw new Error('expected a valid colour');
    expect(toHex(result.value)).toBe('#4f46e5');
    expect(toRgb(result.value)).toBe('rgb(79, 70, 229)');
    expect(toHsl(result.value)).toBe('hsl(243, 75%, 59%)');
  });
});

describe('timestamp', () => {
  it('converts seconds', () => {
    const result = fromTimestamp('1766169000', 'seconds');
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.iso).toBe('2025-12-19T18:30:00.000Z');
      expect(result.value.timestampMilliseconds).toBe(1766169000000);
    }
  });

  it('converts milliseconds', () => {
    const result = fromTimestamp('1766169000000', 'milliseconds');
    expect(result.ok && result.value.timestampSeconds).toBe(1766169000);
  });

  it('rejects non-numeric and out-of-range input', () => {
    expect(fromTimestamp('yesterday', 'seconds').ok).toBe(false);
    expect(fromTimestamp('', 'seconds').ok).toBe(false);
    expect(fromTimestamp('9e99', 'seconds').ok).toBe(false);
  });

  it('parses dates and reports invalid ones', () => {
    expect(fromDateInput('2026-12-19T18:30').ok).toBe(true);
    expect(fromDateInput('not a date').ok).toBe(false);
  });

  it('describes relative time', () => {
    const now = new Date('2026-12-19T18:00:00Z');
    const report = describeDate(new Date('2026-12-19T20:00:00Z'), now);
    expect(report.relative).toBe('in 2 hours');
  });
});

describe('lorem', () => {
  it('generates the requested number of words', () => {
    expect(generateLorem('words', 5).split(' ')).toHaveLength(5);
  });

  it('generates paragraphs separated by blank lines', () => {
    const paragraphs = generateLorem('paragraphs', 3).split('\n\n');
    expect(paragraphs).toHaveLength(3);
    expect(paragraphs[0]?.startsWith('Lorem ipsum')).toBe(true);
  });

  it('can skip the traditional opening', () => {
    const text = generateLorem('paragraphs', 1, false);
    expect(text.startsWith('Lorem ipsum dolor sit amet, consectetur adipiscing elit.')).toBe(false);
  });
});

describe('hash', () => {
  it('computes the known SHA-256 of "abc"', async () => {
    expect(await hashText('abc', 'SHA-256')).toBe(
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    );
  });

  it('computes SHA-512 of empty input', async () => {
    expect(await hashText('', 'SHA-512')).toBe(
      'cf83e1357eefb8bdf1542850d66d8007d620e4050b5715dc83f4a921d36ce9ce47d0d13c5d85f2b0ff8318d2877eec2f63b931bd47417a81a538327af927da3e',
    );
  });
});

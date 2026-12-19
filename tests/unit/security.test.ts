import { describe, expect, it } from 'vitest';
import { decodeJwt } from '../../src/lib/jwt';
import { assessPassword } from '../../src/lib/password-strength';
import { identifyHash } from '../../src/lib/hash-identify';

function makeToken(payload: Record<string, unknown>): string {
  const encode = (value: unknown) =>
    btoa(JSON.stringify(value)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode(payload)}.signature`;
}

describe('jwt', () => {
  it('decodes header and payload', () => {
    const token = makeToken({ sub: '1234567890', name: 'DevLune', iat: 1766169000 });
    const result = decodeJwt(token);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.algorithm).toBe('HS256');
      expect(result.value.payload.name).toBe('DevLune');
      expect(result.value.issuedAt?.toISOString()).toBe('2025-12-19T18:30:00.000Z');
    }
  });

  it('flags expired tokens', () => {
    const token = makeToken({ exp: 1000000000 });
    const result = decodeJwt(token, new Date('2026-01-01T00:00:00Z'));
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.expired).toBe(true);
      expect(result.value.secondsUntilExpiry).toBeLessThan(0);
    }
  });

  it('flags tokens that have not expired', () => {
    const token = makeToken({ exp: 2000000000 });
    const result = decodeJwt(token, new Date('2026-01-01T00:00:00Z'));
    if (!result.ok) throw new Error('expected a valid token');
    expect(result.value.expired).toBe(false);
  });

  it('accepts a Bearer prefix', () => {
    const token = makeToken({ sub: 'abc' });
    expect(decodeJwt(`Bearer ${token}`).ok).toBe(true);
  });

  it('rejects tokens with the wrong number of parts', () => {
    const result = decodeJwt('abc.def');
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/three dot-separated parts/);
  });

  it('rejects malformed payloads', () => {
    expect(decodeJwt('aaa.bbb.ccc').ok).toBe(false);
    expect(decodeJwt('').ok).toBe(false);
  });
});

describe('password strength', () => {
  it('scores a common password as very weak', () => {
    const report = assessPassword('password');
    expect(report.score).toBe(0);
    expect(report.checks.find((check) => check.id === 'not-common')?.passed).toBe(false);
  });

  it('scores a long mixed password highly', () => {
    const report = assessPassword('v3X!q8Lm#Zr2Tb9Wn$4K');
    expect(report.score).toBeGreaterThanOrEqual(3);
  });

  it('penalises repetition and sequences', () => {
    expect(
      assessPassword('aaaaaaaaaaaa').checks.find((check) => check.id === 'no-repeat')?.passed,
    ).toBe(false);
    expect(
      assessPassword('abcabcabcabc').checks.find((check) => check.id === 'no-sequence')?.passed,
    ).toBe(false);
  });

  it('always offers at least one suggestion', () => {
    expect(assessPassword('').suggestions.length).toBeGreaterThan(0);
    expect(assessPassword('v3X!q8Lm#Zr2Tb9Wn$4K').suggestions.length).toBeGreaterThan(0);
  });
});

describe('hash identifier', () => {
  it('identifies a 32 character hex digest as MD5 first', () => {
    const result = identifyHash('5d41402abc4b2a76b9719d911017c592');
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.guesses[0]?.algorithm).toBe('MD5');
  });

  it('identifies SHA-256 by length', () => {
    const result = identifyHash('a'.repeat(64));
    if (!result.ok) throw new Error('expected a result');
    expect(result.guesses.map((guess) => guess.algorithm)).toContain('SHA-256');
  });

  it('recognises bcrypt from its prefix', () => {
    const result = identifyHash('$2b$12$KIXQJ0qJ5Y5Q5Y5Q5Y5Q5u');
    if (!result.ok) throw new Error('expected a result');
    expect(result.guesses[0]?.algorithm).toBe('bcrypt');
    expect(result.guesses[0]?.confidence).toBe('likely');
  });

  it('returns an empty list for unknown lengths', () => {
    const result = identifyHash('abc123');
    if (!result.ok) throw new Error('expected a result');
    expect(result.guesses).toHaveLength(0);
  });

  it('rejects empty and non-hash input', () => {
    expect(identifyHash('').ok).toBe(false);
    expect(identifyHash('not a hash at all!').ok).toBe(false);
  });
});

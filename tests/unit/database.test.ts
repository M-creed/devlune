import { describe, expect, it } from 'vitest';
import { formatSql, splitClauses, tokenizeSql } from '../../src/lib/sql-format';
import { decodeObjectId } from '../../src/lib/objectid';

describe('sql tokenizer', () => {
  it('keeps strings, comments and quoted identifiers intact', () => {
    const tokens = tokenizeSql('select \'a, b\', "weird column" from t -- note\nwhere x = 1');
    const values = tokens.map((token) => token.value);
    expect(values).toContain("'a, b'");
    expect(values).toContain('"weird column"');
    expect(values).toContain('-- note');
  });

  it('handles escaped quotes inside strings', () => {
    const tokens = tokenizeSql("select 'it''s fine'");
    expect(tokens.some((token) => token.value === "'it''s fine'")).toBe(true);
  });
});

describe('formatSql', () => {
  it('uppercases keywords and puts each clause on its own line', () => {
    const output = formatSql('select id, name from users where active = true order by name');
    expect(output).toMatch(/^SELECT/);
    expect(output).toContain('\nFROM');
    expect(output).toContain('\nWHERE');
    expect(output).toContain('\nORDER BY');
  });

  it('preserves string literals exactly', () => {
    const output = formatSql("select * from t where name = 'Ada, Lovelace'");
    expect(output).toContain("'Ada, Lovelace'");
  });

  it('can leave keywords lowercase', () => {
    const output = formatSql('select id from users', { uppercaseKeywords: false });
    expect(output.startsWith('select')).toBe(true);
  });

  it('handles joins and subqueries', () => {
    const output = formatSql(
      'select u.id from users u left join orders o on o.user_id = u.id where u.id in (select user_id from orders)',
    );
    expect(output).toContain('LEFT JOIN');
    expect(output).toContain('\nON');
    expect(output).toContain('SELECT');
  });

  it('returns empty output for empty input', () => {
    expect(formatSql('   ')).toBe('');
  });
});

describe('splitClauses', () => {
  it('splits a query into clauses', () => {
    const clauses = splitClauses('select a from t where b = 1 group by a order by a limit 10');
    expect(clauses.map((clause) => clause.keyword)).toEqual([
      'SELECT',
      'FROM',
      'WHERE',
      'GROUP BY',
      'ORDER BY',
      'LIMIT',
    ]);
  });

  it('does not split inside parentheses', () => {
    const clauses = splitClauses('select (select max(x) from y) as m from t');
    expect(clauses[0]?.keyword).toBe('SELECT');
    expect(clauses[1]?.keyword).toBe('FROM');
  });
});

describe('objectid', () => {
  it('decodes the timestamp from the first four bytes', () => {
    const result = decodeObjectId('507f1f77bcf86cd799439011');
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.timestampSeconds).toBe(0x507f1f77);
      expect(result.value.timestamp.toISOString()).toBe('2012-10-17T21:13:27.000Z');
      expect(result.value.randomValue).toBe('bcf86cd799');
      expect(result.value.counter).toBe(0x439011);
    }
  });

  it('rejects wrong lengths and non-hex input', () => {
    expect(decodeObjectId('abc').ok).toBe(false);
    expect(decodeObjectId('zzzzzzzzzzzzzzzzzzzzzzzz').ok).toBe(false);
    expect(decodeObjectId('').ok).toBe(false);
  });
});

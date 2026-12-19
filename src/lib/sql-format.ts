export interface SqlToken {
  type: 'word' | 'string' | 'comment' | 'number' | 'punct' | 'operator';
  value: string;
}

const MULTI_WORD_KEYWORDS = [
  'LEFT OUTER JOIN',
  'RIGHT OUTER JOIN',
  'FULL OUTER JOIN',
  'LEFT JOIN',
  'RIGHT JOIN',
  'INNER JOIN',
  'FULL JOIN',
  'CROSS JOIN',
  'ORDER BY',
  'GROUP BY',
  'UNION ALL',
  'INSERT INTO',
  'DELETE FROM',
  'IS NOT NULL',
  'IS NULL',
  'NOT IN',
  'NOT LIKE',
  'CREATE TABLE',
  'CREATE INDEX',
  'ALTER TABLE',
  'DROP TABLE',
];

const MAJOR_KEYWORDS = new Set([
  'SELECT',
  'FROM',
  'WHERE',
  'GROUP BY',
  'HAVING',
  'ORDER BY',
  'LIMIT',
  'OFFSET',
  'INSERT INTO',
  'VALUES',
  'UPDATE',
  'SET',
  'DELETE FROM',
  'RETURNING',
  'UNION',
  'UNION ALL',
  'INTERSECT',
  'EXCEPT',
  'WITH',
  'LEFT JOIN',
  'RIGHT JOIN',
  'INNER JOIN',
  'FULL JOIN',
  'CROSS JOIN',
  'LEFT OUTER JOIN',
  'RIGHT OUTER JOIN',
  'FULL OUTER JOIN',
  'ON',
  'CREATE TABLE',
  'ALTER TABLE',
  'DROP TABLE',
  'CREATE INDEX',
]);

const KEYWORDS = new Set([
  ...MAJOR_KEYWORDS,
  'AND',
  'OR',
  'NOT',
  'NULL',
  'IS',
  'IN',
  'LIKE',
  'BETWEEN',
  'AS',
  'ASC',
  'DESC',
  'DISTINCT',
  'CASE',
  'WHEN',
  'THEN',
  'ELSE',
  'END',
  'EXISTS',
  'ALL',
  'ANY',
  'TRUE',
  'FALSE',
  'PRIMARY',
  'KEY',
  'FOREIGN',
  'REFERENCES',
  'DEFAULT',
  'CONSTRAINT',
  'INDEX',
  'UNIQUE',
  'INT',
  'INTEGER',
  'BIGINT',
  'SMALLINT',
  'VARCHAR',
  'TEXT',
  'BOOLEAN',
  'DATE',
  'TIMESTAMP',
  'SERIAL',
  'UUID',
  'COUNT',
  'SUM',
  'AVG',
  'MIN',
  'MAX',
  'COALESCE',
  'CAST',
  'OVER',
  'PARTITION',
  'ROW_NUMBER',
]);

export function tokenizeSql(sql: string): SqlToken[] {
  const tokens: SqlToken[] = [];
  let index = 0;
  while (index < sql.length) {
    const char = sql[index] ?? '';
    const next = sql[index + 1];

    if (/\s/.test(char)) {
      index += 1;
      continue;
    }
    if (char === '-' && next === '-') {
      const end = sql.indexOf('\n', index);
      const stop = end === -1 ? sql.length : end;
      tokens.push({ type: 'comment', value: sql.slice(index, stop) });
      index = stop;
      continue;
    }
    if (char === '/' && next === '*') {
      const end = sql.indexOf('*/', index + 2);
      const stop = end === -1 ? sql.length : end + 2;
      tokens.push({ type: 'comment', value: sql.slice(index, stop) });
      index = stop;
      continue;
    }
    if (char === "'" || char === '"' || char === '`') {
      let cursor = index + 1;
      let value = char;
      while (cursor < sql.length) {
        const current = sql[cursor];
        value += current;
        if (current === char) {
          if (sql[cursor + 1] === char) {
            value += char;
            cursor += 2;
            continue;
          }
          cursor += 1;
          break;
        }
        if (current === '\\' && cursor + 1 < sql.length) {
          value += sql[cursor + 1];
          cursor += 2;
          continue;
        }
        cursor += 1;
      }
      tokens.push({ type: char === "'" ? 'string' : 'word', value });
      index = cursor;
      continue;
    }
    if (char === '[') {
      const end = sql.indexOf(']', index);
      const stop = end === -1 ? sql.length : end + 1;
      tokens.push({ type: 'word', value: sql.slice(index, stop) });
      index = stop;
      continue;
    }
    if (/[0-9]/.test(char)) {
      let cursor = index;
      while (cursor < sql.length && /[0-9._]/.test(sql[cursor] ?? '')) cursor += 1;
      tokens.push({ type: 'number', value: sql.slice(index, cursor) });
      index = cursor;
      continue;
    }
    if (/[A-Za-z_$@#]/.test(char)) {
      let cursor = index;
      while (cursor < sql.length && /[A-Za-z0-9_$@#]/.test(sql[cursor] ?? '')) cursor += 1;
      tokens.push({ type: 'word', value: sql.slice(index, cursor) });
      index = cursor;
      continue;
    }
    if ('(),;.'.includes(char)) {
      tokens.push({ type: 'punct', value: char });
      index += 1;
      continue;
    }
    tokens.push({ type: 'operator', value: char });
    index += 1;
  }
  return tokens;
}

function matchMultiWord(
  tokens: SqlToken[],
  index: number,
): { value: string; length: number } | null {
  for (const phrase of MULTI_WORD_KEYWORDS) {
    const parts = phrase.split(' ');
    let matches = true;
    for (let offset = 0; offset < parts.length; offset += 1) {
      const token = tokens[index + offset];
      if (!token || token.type !== 'word' || token.value.toUpperCase() !== parts[offset]) {
        matches = false;
        break;
      }
    }
    if (matches) return { value: phrase, length: parts.length };
  }
  return null;
}

export interface SqlFormatOptions {
  indent?: number;
  uppercaseKeywords?: boolean;
}

export function formatSql(sql: string, options: SqlFormatOptions = {}): string {
  const indentSize = options.indent ?? 2;
  const uppercase = options.uppercaseKeywords ?? true;
  const tokens = tokenizeSql(sql);
  if (tokens.length === 0) return '';

  const lines: string[] = [];
  let current = '';
  let depth = 0;
  const parenStack: ('inline' | 'block')[] = [];

  const indent = () => ' '.repeat(indentSize * depth);
  const flush = () => {
    if (current.trim()) lines.push(current.trimEnd());
    current = '';
  };
  const startLine = () => {
    flush();
    current = indent();
  };
  const append = (text: string) => {
    if (!current) current = indent();
    const needsSpace =
      current.trim().length > 0 &&
      !current.endsWith(' ') &&
      !current.endsWith('(') &&
      !current.endsWith('.') &&
      !text.startsWith('.') &&
      !text.startsWith(',') &&
      !text.startsWith(')') &&
      !text.startsWith(';');
    current += `${needsSpace ? ' ' : ''}${text}`;
  };

  let index = 0;
  while (index < tokens.length) {
    const token = tokens[index];
    if (!token) break;

    if (token.type === 'comment') {
      startLine();
      append(token.value.trimEnd());
      startLine();
      index += 1;
      continue;
    }

    if (token.type === 'word') {
      const multi = matchMultiWord(tokens, index);
      const rawValue = multi ? multi.value : token.value;
      const upper = rawValue.toUpperCase();
      const isKeyword = KEYWORDS.has(upper) || multi !== null;

      if (isKeyword && MAJOR_KEYWORDS.has(upper)) {
        if (current.trim()) {
          startLine();
        }
        append(uppercase ? upper : rawValue);
        index += multi ? multi.length : 1;
        // Look ahead: a subquery in parentheses starts a block.
        continue;
      }

      if (isKeyword && uppercase) {
        append(upper);
        index += multi ? multi.length : 1;
        continue;
      }

      append(rawValue);
      index += multi ? multi.length : 1;
      continue;
    }

    if (token.type === 'punct') {
      if (token.value === '(') {
        const following = tokens[index + 1];
        const isBlock =
          following?.type === 'word' && MAJOR_KEYWORDS.has(following.value.toUpperCase());
        append('(');
        depth += 1;
        parenStack.push(isBlock ? 'block' : 'inline');
        if (isBlock) startLine();
        index += 1;
        continue;
      }
      if (token.value === ')') {
        const kind = parenStack.pop() ?? 'inline';
        depth = Math.max(0, depth - 1);
        if (kind === 'block') {
          startLine();
          current += ')';
        } else {
          current += ')';
        }
        index += 1;
        continue;
      }
      if (token.value === ',') {
        current += ',';
        const kind = parenStack[parenStack.length - 1] ?? 'block';
        if (kind === 'block' || parenStack.length === 0) {
          startLine();
          current = `${indent()}${' '.repeat(indentSize)}`;
        } else {
          current += ' ';
        }
        index += 1;
        continue;
      }
      if (token.value === ';') {
        current += ';';
        startLine();
        index += 1;
        continue;
      }
      if (token.value === '.') {
        current = current.trimEnd();
        current += '.';
        index += 1;
        continue;
      }
      append(token.value);
      index += 1;
      continue;
    }

    append(token.value);
    index += 1;
  }
  flush();
  return lines.join('\n');
}

export interface Clause {
  keyword: string;
  body: string;
}

/** Splits a query into top-level clauses for the explainer. */
export function splitClauses(sql: string): Clause[] {
  const tokens = tokenizeSql(sql);
  const clauses: Clause[] = [];
  let depth = 0;
  let currentKeyword: string | null = null;
  let buffer: string[] = [];

  const push = () => {
    if (currentKeyword) {
      clauses.push({ keyword: currentKeyword, body: buffer.join(' ').trim() });
    }
    buffer = [];
  };

  let index = 0;
  while (index < tokens.length) {
    const token = tokens[index];
    if (!token) break;
    if (token.type === 'punct' && token.value === '(') depth += 1;
    if (token.type === 'punct' && token.value === ')') depth = Math.max(0, depth - 1);

    const multi = token.type === 'word' ? matchMultiWord(tokens, index) : null;
    const word = multi ? multi.value : token.type === 'word' ? token.value.toUpperCase() : null;
    if (word && depth === 0 && MAJOR_KEYWORDS.has(word) && word !== 'ON') {
      push();
      currentKeyword = word;
      index += multi ? multi.length : 1;
      continue;
    }
    buffer.push(token.value);
    index += 1;
  }
  push();
  return clauses.filter((clause) => clause.keyword !== null);
}

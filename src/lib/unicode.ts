export type UnicodeResult = { ok: true; value: string } | { ok: false; error: string };

/** Text to a "U+1F600" style list, one code point per line. */
export function textToCodePoints(text: string, separator = ' '): string {
  return Array.from(text)
    .map((char) => {
      const code = char.codePointAt(0) ?? 0;
      return `U+${code.toString(16).toUpperCase().padStart(4, '0')}`;
    })
    .join(separator);
}

/** Text to JavaScript escape sequences, using surrogate pairs above U+FFFF. */
export function textToEscapes(text: string): string {
  let output = '';
  for (const char of Array.from(text)) {
    const code = char.codePointAt(0) ?? 0;
    if (code > 0xffff) {
      const high = Math.floor((code - 0x10000) / 0x400) + 0xd800;
      const low = ((code - 0x10000) % 0x400) + 0xdc00;
      output += `\\u${high.toString(16).padStart(4, '0')}\\u${low.toString(16).padStart(4, '0')}`;
    } else {
      output += `\\u${code.toString(16).padStart(4, '0')}`;
    }
  }
  return output;
}

/**
 * Converts escape sequences back to text. Supports \uXXXX, \u{XXXXX}, \xXX
 * and \U0001F600. Invalid escapes are reported rather than dropped.
 */
export function escapesToText(input: string): UnicodeResult {
  let output = '';
  let index = 0;
  while (index < input.length) {
    const char = input[index];
    if (char !== '\\') {
      output += char;
      index += 1;
      continue;
    }
    const next = input[index + 1];
    if (next === 'u') {
      if (input[index + 2] === '{') {
        const end = input.indexOf('}', index + 3);
        if (end === -1) return { ok: false, error: 'Unclosed \\u{...} escape sequence.' };
        const hex = input.slice(index + 3, end);
        const code = Number.parseInt(hex, 16);
        if (!/^[0-9a-fA-F]{1,6}$/.test(hex) || code > 0x10ffff) {
          return { ok: false, error: `Invalid code point in escape: \\u{${hex}}` };
        }
        output += String.fromCodePoint(code);
        index = end + 1;
        continue;
      }
      const hex = input.slice(index + 2, index + 6);
      if (!/^[0-9a-fA-F]{4}$/.test(hex)) {
        return {
          ok: false,
          error: `Invalid \\u escape at character ${index + 1}: expected four hexadecimal digits.`,
        };
      }
      output += String.fromCharCode(Number.parseInt(hex, 16));
      index += 6;
      continue;
    }
    if (next === 'x') {
      const hex = input.slice(index + 2, index + 4);
      if (!/^[0-9a-fA-F]{2}$/.test(hex)) {
        return {
          ok: false,
          error: `Invalid \\x escape at character ${index + 1}: expected two hexadecimal digits.`,
        };
      }
      output += String.fromCharCode(Number.parseInt(hex, 16));
      index += 4;
      continue;
    }
    if (next === 'U') {
      const hex = input.slice(index + 2, index + 10);
      if (!/^[0-9a-fA-F]{8}$/.test(hex)) {
        return {
          ok: false,
          error: `Invalid \\U escape at character ${index + 1}: expected eight hexadecimal digits.`,
        };
      }
      const code = Number.parseInt(hex, 16);
      if (code > 0x10ffff) return { ok: false, error: 'Code point above U+10FFFF.' };
      output += String.fromCodePoint(code);
      index += 10;
      continue;
    }
    if (next === '\\') {
      output += '\\';
      index += 2;
      continue;
    }
    if (next === 'n') {
      output += '\n';
      index += 2;
      continue;
    }
    if (next === 't') {
      output += '\t';
      index += 2;
      continue;
    }
    if (next === 'r') {
      output += '\r';
      index += 2;
      continue;
    }
    output += char;
    index += 1;
  }
  return { ok: true, value: output };
}

export function countCodePoints(text: string): number {
  return Array.from(text).length;
}

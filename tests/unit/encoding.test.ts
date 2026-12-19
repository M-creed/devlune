import { describe, expect, it } from 'vitest';
import { decodeBase64, encodeBase64 } from '../../src/lib/base64';
import { decodeHtmlEntities, encodeHtmlEntities } from '../../src/lib/html-entities';
import {
  decodeFullUrl,
  decodeUrlComponent,
  encodeFullUrl,
  encodeUrlComponent,
  parseUrl,
} from '../../src/lib/url';
import { escapesToText, textToCodePoints, textToEscapes } from '../../src/lib/unicode';

describe('base64', () => {
  it('round-trips ASCII', () => {
    const encoded = encodeBase64('Hello, world');
    expect(encoded.ok && encoded.value).toBe('SGVsbG8sIHdvcmxk');
    const decoded = decodeBase64('SGVsbG8sIHdvcmxk');
    expect(decoded.ok && decoded.value).toBe('Hello, world');
  });

  it('round-trips Unicode including emoji', () => {
    const text = 'مرحبا \u{1F600} café';
    const encoded = encodeBase64(text);
    expect(encoded.ok).toBe(true);
    if (encoded.ok) {
      const decoded = decodeBase64(encoded.value);
      expect(decoded.ok && decoded.value).toBe(text);
    }
  });

  it('handles empty input', () => {
    expect(encodeBase64('')).toEqual({ ok: true, value: '' });
    expect(decodeBase64('')).toEqual({ ok: true, value: '' });
  });

  it('accepts URL-safe characters and missing padding', () => {
    expect(decodeBase64('SGVsbG8td29ybGQ_').ok).toBe(true);
  });

  it('rejects characters outside the alphabet', () => {
    expect(decodeBase64('not base64!!').ok).toBe(false);
  });

  it('reports binary data instead of decoding it as text', () => {
    const result = decodeBase64('/w==');
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/not valid UTF-8/i);
  });
});

describe('url encoding', () => {
  it('encodes components and keeps reserved characters escaped', () => {
    const result = encodeUrlComponent('a b&c=d');
    expect(result.ok && result.value).toBe('a%20b%26c%3Dd');
  });

  it('keeps URL structure in full-URL mode', () => {
    const result = encodeFullUrl('https://example.com/a b?x=1&y=2');
    expect(result.ok && result.value).toBe('https://example.com/a%20b?x=1&y=2');
  });

  it('decodes Unicode', () => {
    const result = decodeUrlComponent('%D9%85%D8%B1%D8%AD%D8%A8%D8%A7');
    expect(result.ok && result.value).toBe('مرحبا');
  });

  it('reports malformed percent encoding', () => {
    const result = decodeUrlComponent('%E0%A4%A');
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/Malformed/i);
  });

  it('decodes full URLs without touching reserved characters', () => {
    const result = decodeFullUrl('https://example.com/a%20b?x=1');
    expect(result.ok && result.value).toBe('https://example.com/a b?x=1');
  });
});

describe('parseUrl', () => {
  it('splits a full URL into components', () => {
    const result = parseUrl('https://api.example.com:8443/v1/users?page=2&sort=name#top');
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.protocol).toBe('https');
      expect(result.value.hostname).toBe('api.example.com');
      expect(result.value.port).toBe('8443');
      expect(result.value.pathname).toBe('/v1/users');
      expect(result.value.hash).toBe('#top');
      expect(result.value.parameters).toHaveLength(2);
      expect(result.value.parameters[0]?.key).toBe('page');
    }
  });

  it('reports relative URLs', () => {
    const result = parseUrl('/tools/json-formatter');
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toMatch(/relative/i);
  });

  it('rejects nonsense', () => {
    expect(parseUrl('ht!tp://%%%').ok).toBe(false);
  });
});

describe('html entities', () => {
  it('escapes the five special characters', () => {
    expect(encodeHtmlEntities('<a href="x">Tom & Jerry\'s</a>')).toBe(
      '&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;',
    );
  });

  it('can leave quotes alone', () => {
    expect(encodeHtmlEntities('"x"', false)).toBe('"x"');
  });

  it('decodes named and numeric entities', () => {
    const result = decodeHtmlEntities('&lt;p&gt;caf&eacute; &amp; &#169; &#x1F600;&lt;/p&gt;');
    expect(result.value).toBe('<p>caf\u00e9 & \u00a9 \u{1F600}</p>');
    expect(result.unknown).toEqual([]);
  });

  it('leaves unknown entities untouched and lists them', () => {
    const result = decodeHtmlEntities('&notarealentity; &amp;');
    expect(result.value).toBe('&notarealentity; &');
    expect(result.unknown).toEqual(['&notarealentity;']);
  });

  it('decodes to text without producing markup', () => {
    expect(decodeHtmlEntities('&lt;script&gt;alert(1)&lt;/script&gt;').value).toBe(
      '<script>alert(1)</script>',
    );
  });
});

describe('unicode', () => {
  it('converts text to code points', () => {
    expect(textToCodePoints('A\u00e9')).toBe('U+0041 U+00E9');
  });

  it('uses surrogate pairs above U+FFFF', () => {
    expect(textToEscapes('\u{1F600}')).toBe('\\ud83d\\ude00');
  });

  it('converts escapes back to text', () => {
    const result = escapesToText('\\u0041\\u00e9');
    expect(result.ok && result.value).toBe('A\u00e9');
  });

  it('handles \\u{...} and \\x escapes', () => {
    const result = escapesToText('\\u{1F600}\\x41');
    expect(result.ok && result.value).toBe('\u{1F600}A');
  });

  it('reports invalid escapes', () => {
    expect(escapesToText('\\u12').ok).toBe(false);
    expect(escapesToText('\\u{110000}').ok).toBe(false);
  });

  it('round-trips an emoji through escapes', () => {
    const result = escapesToText(textToEscapes('\u{1F680}'));
    expect(result.ok && result.value).toBe('\u{1F680}');
  });
});

import { describe, expect, it } from 'vitest';
import { normalizeLabel, parseInline } from '../../src/lib/markdown';

describe('parseInline', () => {
  it('returns one text token for plain text', () => {
    expect(parseInline('Nothing special here.')).toEqual([
      { type: 'text', value: 'Nothing special here.' },
    ]);
  });

  it('reads inline code', () => {
    expect(parseInline('Set `listen 443` on the block.')).toEqual([
      { type: 'text', value: 'Set ' },
      { type: 'code', value: 'listen 443' },
      { type: 'text', value: ' on the block.' },
    ]);
  });

  it('reads bold', () => {
    expect(parseInline('**DNS lookup** resolves names.')).toEqual([
      { type: 'strong', value: 'DNS lookup' },
      { type: 'text', value: ' resolves names.' },
    ]);
  });

  it('mixes bold and code in one line', () => {
    expect(parseInline('**Headers** (`/api/http-headers`) answers.')).toEqual([
      { type: 'strong', value: 'Headers' },
      { type: 'text', value: ' (' },
      { type: 'code', value: '/api/http-headers' },
      { type: 'text', value: ') answers.' },
    ]);
  });

  it('leaves a lone asterisk or backtick as text', () => {
    expect(parseInline('2 * 3 and a ` here')).toEqual([
      { type: 'text', value: '2 * 3 and a ` here' },
    ]);
  });

  it('does not treat empty markers as formatting', () => {
    expect(parseInline('****')).toEqual([{ type: 'text', value: '****' }]);
    expect(parseInline('``')).toEqual([{ type: 'text', value: '``' }]);
  });
});

describe('normalizeLabel', () => {
  it('gives a plain section name the emoji the notes use', () => {
    expect(normalizeLabel('Added')).toBe('✨ Added');
    expect(normalizeLabel('Changed')).toBe('🔧 Changed');
    expect(normalizeLabel('Fixed')).toBe('🐛 Fixed');
    expect(normalizeLabel('Known limitations')).toBe('⚠️ Known limitations');
  });

  it('leaves an already labelled heading alone', () => {
    expect(normalizeLabel('✨ Added')).toBe('✨ Added');
    expect(normalizeLabel('⚠️ Known limitations')).toBe('⚠️ Known limitations');
  });

  it('leaves a heading it does not know alone', () => {
    expect(normalizeLabel('Guards on all five')).toBe('Guards on all five');
  });

  it('trims stray whitespace', () => {
    expect(normalizeLabel('  Fixed ')).toBe('🐛 Fixed');
  });
});

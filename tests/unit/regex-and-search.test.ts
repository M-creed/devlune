import { describe, expect, it } from 'vitest';
import { highlight, looksRisky, runRegex, validateFlags } from '../../src/lib/regex';
import { searchTools, scoreTool } from '../../src/lib/search';
import { availableTools, getTool, toolsInCategory } from '../../src/data/tool-meta';

describe('regex', () => {
  it('finds every match with the global flag', () => {
    const result = runRegex('\\d+', 'g', 'a1 b22 c333');
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.matches.map((match) => match.value)).toEqual(['1', '22', '333']);
  });

  it('reports capture groups and named groups', () => {
    const result = runRegex('(?<year>\\d{4})-(\\d{2})', 'g', '2026-12');
    if (!result.ok) throw new Error('expected matches');
    expect(result.matches[0]?.groups).toEqual(['2026', '12']);
    expect(result.matches[0]?.named.year).toBe('2026');
  });

  it('respects the case-insensitive flag', () => {
    const result = runRegex('abc', 'gi', 'ABC abc');
    if (!result.ok) throw new Error('expected matches');
    expect(result.matches).toHaveLength(2);
  });

  it('returns a syntax error for an invalid pattern', () => {
    const result = runRegex('([a-z', 'g', 'text');
    expect(result.ok).toBe(false);
  });

  it('rejects unknown flags', () => {
    expect(validateFlags('gz')).toMatch(/Unknown flag/);
    expect(validateFlags('gg')).toMatch(/only be used once/);
    expect(validateFlags('gim')).toBeNull();
  });

  it('enforces size limits', () => {
    const result = runRegex('a', 'g', 'a'.repeat(100_001));
    expect(result.ok).toBe(false);
  });

  it('caps the number of matches', () => {
    const result = runRegex('a', 'g', 'a'.repeat(2000), { maxMatches: 10 });
    if (!result.ok) throw new Error('expected matches');
    expect(result.matches).toHaveLength(10);
    expect(result.truncated).toBe(true);
  });

  it('warns about nested quantifiers', () => {
    expect(looksRisky('(a+)+b')).toBe(true);
    expect(looksRisky('\\d+')).toBe(false);
  });

  it('handles empty patterns and empty text', () => {
    expect(runRegex('', 'g', 'text').ok).toBe(false);
    const empty = runRegex('a', 'g', '');
    expect(empty.ok).toBe(true);
    if (empty.ok) expect(empty.matches).toHaveLength(0);
  });

  it('splits text into highlighted segments', () => {
    const result = runRegex('cat', 'g', 'a cat and a cat');
    if (!result.ok) throw new Error('expected matches');
    const segments = highlight('a cat and a cat', result.matches);
    expect(segments.filter((segment) => segment.match)).toHaveLength(2);
    expect(segments.map((segment) => segment.text).join('')).toBe('a cat and a cat');
  });
});

describe('search', () => {
  it('ranks an exact name match above a description match', () => {
    const formatter = getTool('json-formatter');
    const minifier = getTool('json-minifier');
    if (!formatter || !minifier) throw new Error('tools missing');
    expect(scoreTool(formatter, 'json formatter')).toBeGreaterThan(
      scoreTool(minifier, 'formatter'),
    );
  });

  it('finds tools by keyword', () => {
    const results = searchTools('base64', availableTools);
    expect(results[0]?.slug).toBe('base64-encoder');
  });

  it('finds tools by category name', () => {
    const results = searchTools('encoding', availableTools);
    expect(results.length).toBeGreaterThan(0);
  });

  it('returns nothing for nonsense', () => {
    expect(searchTools('zzzzqqq', availableTools)).toHaveLength(0);
  });

  it('returns the full list for an empty query', () => {
    expect(searchTools('', availableTools)).toHaveLength(availableTools.length);
  });

  it('matches multi-word queries across fields', () => {
    const results = searchTools('json minify', availableTools);
    expect(results[0]?.slug).toBe('json-minifier');
  });
});

describe('tool registry', () => {
  it('has unique slugs', () => {
    const slugs = availableTools.map((tool) => tool.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('gives every tool a description, summary and keywords', () => {
    for (const tool of availableTools) {
      expect(tool.description.length).toBeGreaterThan(20);
      expect(tool.summary.length).toBeGreaterThan(40);
      expect(tool.keywords.length).toBeGreaterThan(0);
    }
  });

  it('assigns every tool to a real category', () => {
    for (const tool of availableTools) {
      expect(toolsInCategory(tool.category)).toContain(tool);
    }
  });
});

import type { ToolMeta } from '../data/tool-meta';

/**
 * Scores a tool against a query. Returns 0 when there is no match.
 * Matching is case-insensitive and covers name, category, keywords and
 * description so that "base64" and "encode" both find the same tool.
 */
export function scoreTool(tool: ToolMeta, query: string, extra = ''): number {
  const q = query.trim().toLowerCase();
  if (!q) return 0;
  const name = tool.name.toLowerCase();
  const slug = tool.slug.toLowerCase();
  const description = tool.description.toLowerCase();
  const keywords = tool.keywords.join(' ').toLowerCase();
  const category = tool.category.toLowerCase();

  if (name.startsWith(q)) return 100;
  if (name.includes(q)) return 80;
  if (slug.includes(q)) return 70;
  if (keywords.split(/[\s,]+/).some((word) => word.startsWith(q))) return 60;
  if (keywords.includes(q)) return 50;
  if (category.includes(q)) return 40;
  if (description.includes(q)) return 20;
  if (extra && extra.toLowerCase().includes(q)) return 15;

  // Every whitespace-separated token must match somewhere.
  const tokens = q.split(/\s+/).filter(Boolean);
  if (tokens.length > 1) {
    const haystack = `${name} ${slug} ${keywords} ${category} ${description}`;
    if (tokens.every((token) => haystack.includes(token))) return 10;
  }
  return 0;
}

export function searchTools(
  query: string,
  list: ToolMeta[],
  extra?: (tool: ToolMeta) => string,
): ToolMeta[] {
  const trimmed = query.trim();
  if (!trimmed) return list;
  return list
    .map((tool) => ({ tool, score: scoreTool(tool, trimmed, extra ? extra(tool) : '') }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name))
    .map((entry) => entry.tool);
}

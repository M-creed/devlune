/** A release as the /api/releases endpoint returns it. */
export interface ReleaseEntry {
  tag: string;
  name: string | null;
  publishedAt: string | null;
  url: string;
  prerelease: boolean;
  draft: boolean;
  notes: string;
}

/** The date a release was published, as YYYY-MM-DD, or '' when unknown. */
export function formatReleaseDate(value: string | null): string {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toISOString().slice(0, 10);
}

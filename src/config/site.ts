/**
 * Single source of truth for site-wide identity and URLs.
 *
 * The public URL comes from VITE_SITE_URL so that moving to a custom domain is
 * a one-line change (or an environment variable update in the host). Canonical
 * links, Open Graph tags, the sitemap and robots.txt all derive from it.
 */
const rawUrl =
  (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://devlune.vercel.app';

export const site = {
  name: 'DevLune',
  tagline: 'Everything developers need. One place.',
  description:
    'DevLune is a free, privacy-first developer toolkit: JSON, encoding, generators, regex, database, Linux and security utilities that run in your browser.',
  shortDescription: 'A free, privacy-first developer toolkit that runs in your browser.',
  url: rawUrl.replace(/\/+$/, ''),
  locale: 'en',
  github: 'https://github.com/M-creed/devlune',
  githubIssues: 'https://github.com/M-creed/devlune/issues',
  author: 'DevLune contributors',
  license: 'MIT',
  version: '0.1.0',
} as const;

export function absoluteUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${site.url}${clean === '/' ? '' : clean}`;
}

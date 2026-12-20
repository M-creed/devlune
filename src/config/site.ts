/**
 * Single source of truth for site-wide identity and URLs.
 *
 * The public URL comes from VITE_SITE_URL so that moving to a custom domain is
 * a one-line change (or an environment variable update in the host). Canonical
 * links, Open Graph tags, the sitemap and robots.txt all derive from it.
 */
const rawUrl =
  (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://devlune.is-a.si';

export const site = {
  name: 'DevLune',
  tagline: 'Everything developers need. One place.',
  description:
    'DevLune is a free, privacy-first developer toolkit: JSON, encoding, generators, regex, database, Linux, security and network utilities. Most run entirely in your browser; the five network tools use one endpoint on our server.',
  shortDescription:
    'A free, privacy-first developer toolkit. Almost everything runs in your browser.',
  url: rawUrl.replace(/\/+$/, ''),
  locale: 'en',
  github: 'https://github.com/M-creed/devlune',
  githubIssues: 'https://github.com/M-creed/devlune/issues',
  releases: 'https://github.com/M-creed/devlune/releases',
  author: 'DevLune contributors',
  /** Social share image (Open Graph / Twitter). Served from public/. */
  ogImage: '/og-image.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'DevLune - free developer toolkit',
  license: 'MIT',
  version: '0.3.0',
} as const;

export function absoluteUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${site.url}${clean === '/' ? '' : clean}`;
}

export interface ReleaseSection {
  type: 'added' | 'changed' | 'fixed' | 'security' | 'known';
  items: string[];
}

export interface Release {
  version: string;
  date: string;
  summary: string;
  sections: ReleaseSection[];
}

/**
 * Single source for release notes. The changelog page renders this, and
 * scripts/generate-changelog.ts writes CHANGELOG.md from it, so the site and
 * the repository can never drift apart.
 */
export const releases: Release[] = [
  {
    version: '0.1.0',
    date: '2026-12-19',
    summary:
      'First public build: the foundation, the design system and 27 tools that run entirely in the browser.',
    sections: [
      {
        type: 'added',
        items: [
          'React 19, TypeScript strict, Vite, Tailwind CSS v4 and React Router, with ESLint, Prettier and Vitest configured.',
          'Dark, light and system themes, remembered in localStorage.',
          'Homepage, tools directory with search and category filters, favourites and recently used tools.',
          'JSON tools: formatter, validator, minifier and tree viewer.',
          'Encoding tools: Base64, URL, HTML entities and Unicode conversion.',
          'Generators: UUID, password, lorem ipsum, timestamp, colour and SHA-256/384/512 hashes.',
          'Regex tester with match highlighting, capture groups and a worker timeout.',
          'Database tools: SQL formatter, SQL explainer and MongoDB ObjectId decoder.',
          'Linux tools: cron generator, file permissions calculator, Nginx helper and command reference.',
          'Security tools: JWT decoder, password strength, security headers reference and hash identifier.',
          'URL parser.',
          'Per-page titles, descriptions, canonical URLs and Open Graph tags, plus robots.txt and a generated sitemap.',
          'Unit tests for the logic behind every tool.',
          'Privacy policy, terms, about and contact pages.',
          'MIT licence, contribution guide, code of conduct, security policy, issue and pull request templates, and a CI workflow.',
        ],
      },
      {
        type: 'known',
        items: [
          'DNS, IP lookup, HTTP headers, TLS certificate and public IP tools are listed as planned and are not implemented: they need a serverless backend that validates input and rate-limits requests.',
          'Canonical URLs and the sitemap point at the Vercel deployment until a custom domain is configured.',
        ],
      },
    ],
  },
];

export const latestRelease = releases[0];

export const sectionLabels: Record<ReleaseSection['type'], string> = {
  added: 'Added',
  changed: 'Changed',
  fixed: 'Fixed',
  security: 'Security',
  known: 'Known limitations',
};

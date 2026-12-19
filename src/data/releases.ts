export interface ReleaseSection {
  type: 'added' | 'changed' | 'fixed' | 'security' | 'known';
  items: string[];
}

export interface Release {
  version: string;
  date: string;
  title?: string;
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
    version: '0.3.0',
    date: '2026-12-19',
    title: 'A page per release, and the site in Arabic and Simplified Chinese',
    summary:
      'Every version has a page of its own, a language menu switches the whole site between English, Arabic and Simplified Chinese, and the tools, the legal pages and the release notes are translated.',
    sections: [
      {
        type: 'added',
        items: [
          "**A page per version.** Each entry in the header's Releases menu opens `/releases/vX.Y.Z`, a page with that release alone: the tag, the name, the date, the latest badge, the GitHub link, the full notes and chips to the other versions. All versions still lists every release together, and the older `/releases#rel-vX.Y.Z` links still land on the list.",
          "A version that does not exist shows a clear 'version not found' panel with a link back to all versions, instead of an empty page.",
          '**A language menu** in the header, next to the theme toggle: English, العربية and 简体中文. Each language is written in its own script, the current one is ticked, and the choice is remembered in the browser.',
          'The whole site follows the language, `lang` and `dir` included. Arabic flips the layout to right-to-left, down to the navigation, the spacing, the arrows and the dropdowns; Chinese stays left-to-right; English stays the default.',
          'The menu is a real button with `aria-expanded` and `aria-controls`, opens with Enter or Space, moves with the arrow keys, closes on Escape and returns focus, and its items are `menuitemradio` with `aria-checked`.',
          'On a phone the language menu is a row of three buttons in the side menu, under Releases.',
          'Translated: the header, the footer, search, the home page, the tools directory, the categories, the tool pages, the releases list and the version pages, the changelog, about, contact, the guide, the 404 page, the names and descriptions of all 32 tools and the 8 categories, and the inside of every tool: labels, buttons, placeholders, output boxes and the how-to steps.',
          'Privacy, Terms and License are translated as well. The MIT licence text itself stays in English, because it is the legal instrument and a translated copy would not be the licence.',
          'Search understands the translated names, so searching منسّق or 格式化 finds the JSON formatter.',
          'Release notes are translated too. They live in `src/data/releases.ts`, the same file that generates `CHANGELOG.md`, so a version added there is translated on the site at once; `npm run check:notes` prints any version still missing a translation.',
        ],
      },
      {
        type: 'changed',
        items: [
          "The 'this part is English only' notices are gone, because the text they warned about is now translated.",
          'Technical terms stay in Latin script in every language: JSON, DNS, `/api` and the endpoint paths.',
        ],
      },
      {
        type: 'known',
        items: [
          'A release published on GitHub before its notes are added to `src/data/releases.ts` shows the English notes and says the translation is not in yet.',
        ],
      },
    ],
  },
  {
    version: '0.2.1',
    date: '2026-12-19',
    title: 'Version pages that load in production',
    summary:
      'Two fixes from the release day: version pages returned a 404 in production, and the English-only notice read backwards on Arabic pages.',
    sections: [
      {
        type: 'fixed',
        items: [
          "**Version pages in production.** `/releases/v0.2.0` worked on a local preview and returned Vercel's own 404 on the live site, because the rewrite rule skipped every path containing a dot and a version tag has two. Every path now reaches the app except `/api` and the real static files: `assets`, `icons`, `favicon.svg`, `robots.txt`, `sitemap.xml` and `site.webmanifest`.",
          '**The English-only notice.** On a translated page it now follows the direction of the page it sits in, so it no longer reads backwards in Arabic.',
        ],
      },
    ],
  },
  {
    version: '0.2.0',
    date: '2026-12-19',
    title: 'Network tools, and copy that tells the truth',
    summary:
      'Five network tools with a real endpoint behind each one, a Versions page fed by GitHub, and copy across the site that says exactly what leaves the browser.',
    sections: [
      {
        type: 'added',
        items: [
          '**DNS lookup** (`/api/dns-lookup`): A, AAAA, CNAME, MX, TXT, NS, SOA, CAA, SRV and PTR records for a hostname. Sends the hostname. Asks Google Public DNS, and falls back to Cloudflare if the first does not answer.',
          '**IP lookup** (`/api/ip-lookup`): country, region, city, coordinates, timezone, ASN, organisation and ISP for an address or hostname. Sends the address or hostname you type.',
          '**HTTP headers** (`/api/http-headers`): the status line, the response headers and the redirect chain for a URL, up to three redirects, with every destination checked before it is followed. Sends the URL.',
          '**TLS certificate** (`/api/ssl-certificate`): issuer, subject, validity window, subject alternative names and days remaining for a hostname, and it says so when a certificate has expired or is self-signed. Sends the hostname.',
          '**Public IP** (`/api/public-ip`): the address your connection arrives from, and whether it is IPv4 or IPv6. Sends nothing but the request itself; no third party is asked.',
          'Guards on all five: the input is validated before any request leaves the server, each caller gets 20 requests a minute (60 for public IP), an upstream call times out after 7 to 8 seconds instead of hanging, and no query is written anywhere.',
          "**Versions page** at `/releases`, listing the repository's real GitHub releases through `/api/releases`, which caches the answer at the edge for a few minutes so the browser never calls GitHub directly.",
          'Releases links in the header and the footer.',
        ],
      },
      {
        type: 'changed',
        items: [
          'Canonical URLs, Open Graph URLs, `robots.txt` and the sitemap now derive from one configured site URL instead of a hard-coded placeholder.',
          'The homepage, guide, about page, tools directory, footer and the per-tool privacy note now describe the network tools as server-assisted, and no longer claim that everything runs in the browser.',
          'The guide reads its tool count from the registry and lists the categories in their current order.',
          'Category order: database, Linux, security, web and network, JSON, encoding, generators, regex.',
        ],
      },
      {
        type: 'fixed',
        items: [
          'The Nginx helper no longer generates an HTTP-only configuration that redirects to `https`, and no longer lists `www` twice in `server_name`.',
          'The Nginx helper rejects a domain that cannot work (an IP address, a space, a wildcard, a missing TLD, an illegal character) and says why, instead of producing a plausible but broken configuration.',
          'The five serverless functions import their helpers with explicit `.js` extensions, so the module build stops failing at runtime.',
        ],
      },
      {
        type: 'known',
        items: [
          'The network tools answer from this deployment, so a blocked upstream (a GitHub rate limit, a slow DNS server) shows as an error instead of a cached answer.',
          'The rate limit is counted per running instance, so it slows a single caller down rather than enforcing a global quota.',
          'DNS answers come from a public resolver, not from your own: a record that exists only on a private resolver will not appear.',
          'Canonical URLs and the sitemap point at the Vercel deployment until a custom domain is configured.',
        ],
      },
    ],
  },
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
  added: '✨ Added',
  changed: '🔧 Changed',
  fixed: '🐛 Fixed',
  security: '🔒 Security',
  known: '⚠️ Known limitations',
};

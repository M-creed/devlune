# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

This file is generated from `src/data/releases.ts` by `npm run changelog`.

## [0.2.0] - 2026-12-19

Five network tools answered by a small serverless endpoint, a Versions page fed by GitHub, and copy that says exactly what leaves the browser.

### Added

- DNS lookup, IP lookup, HTTP header inspection, TLS certificate inspection and public IP, each answered by a function on this domain instead of a third-party API.
- What each network tool sends: DNS lookup sends the hostname, IP lookup sends the address or hostname you type, HTTP headers sends the URL, TLS certificate sends the hostname, and public IP sends nothing but the request itself.
- Guards on those endpoints: input validation, a per-address rate limit, a request timeout and a size cap, with the upstream answer passed back and nothing stored.
- A Versions page that lists the real GitHub releases, read through an endpoint that caches the answer for a few minutes so the browser never talks to GitHub directly.
- Releases links in the header and the footer.

### Changed

- Canonical URLs, Open Graph URLs, robots.txt and the sitemap now derive from one configured site URL instead of a hard-coded placeholder.
- The homepage, guide, about page, tools directory, footer and per-tool privacy note describe the network tools as server-assisted, and no longer claim that everything runs in the browser.
- The guide reads its tool count from the registry and lists the categories in their current order.
- Category order: database, Linux, security, web and network, JSON, encoding, generators, regex.

### Fixed

- The Nginx helper no longer generates an HTTP-only configuration that redirects to https, and no longer lists www twice in server_name.
- The Nginx helper rejects a domain that cannot work (an IP address, a space, a wildcard, a missing TLD, an illegal character) and explains why, instead of producing a plausible but broken configuration.
- The five serverless functions import their helpers with explicit .js extensions, so the module build stops failing at runtime.

### Known limitations

- The network tools answer from this deployment, so a blocked upstream (a GitHub rate limit, a slow DNS server) shows as an error instead of a cached answer.
- Canonical URLs and the sitemap point at the Vercel deployment until a custom domain is configured.

## [0.1.0] - 2026-12-19

First public build: the foundation, the design system and 27 tools that run entirely in the browser.

### Added

- React 19, TypeScript strict, Vite, Tailwind CSS v4 and React Router, with ESLint, Prettier and Vitest configured.
- Dark, light and system themes, remembered in localStorage.
- Homepage, tools directory with search and category filters, favourites and recently used tools.
- JSON tools: formatter, validator, minifier and tree viewer.
- Encoding tools: Base64, URL, HTML entities and Unicode conversion.
- Generators: UUID, password, lorem ipsum, timestamp, colour and SHA-256/384/512 hashes.
- Regex tester with match highlighting, capture groups and a worker timeout.
- Database tools: SQL formatter, SQL explainer and MongoDB ObjectId decoder.
- Linux tools: cron generator, file permissions calculator, Nginx helper and command reference.
- Security tools: JWT decoder, password strength, security headers reference and hash identifier.
- URL parser.
- Per-page titles, descriptions, canonical URLs and Open Graph tags, plus robots.txt and a generated sitemap.
- Unit tests for the logic behind every tool.
- Privacy policy, terms, about and contact pages.
- MIT licence, contribution guide, code of conduct, security policy, issue and pull request templates, and a CI workflow.

### Known limitations

- DNS, IP lookup, HTTP headers, TLS certificate and public IP tools are listed as planned and are not implemented: they need a serverless backend that validates input and rate-limits requests.
- Canonical URLs and the sitemap point at the Vercel deployment until a custom domain is configured.

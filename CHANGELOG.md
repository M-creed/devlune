# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

This file is generated from `src/data/releases.ts` by `npm run changelog`.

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

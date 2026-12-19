# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-19

### Added

- Project scaffold: React 19, TypeScript strict, Vite, Tailwind CSS v4, React Router, ESLint,
  Prettier and Vitest.
- Design system with dark, light and system themes, persisted in `localStorage`.
- Homepage, tools directory with search and category filters, favourites and recent tools.
- Twenty-seven tools that run entirely in the browser: JSON formatter, validator, minifier and
  viewer; Base64, URL, HTML entity and Unicode converters; UUID, password, lorem ipsum, timestamp,
  colour and hash generators; regex tester; SQL formatter, SQL explainer and MongoDB ObjectId
  decoder; cron generator, file permissions calculator, Nginx helper and Linux command reference;
  JWT decoder, password strength checker, security headers reference and hash identifier; URL
  parser.
- Per-page titles, descriptions, canonical URLs and Open Graph tags, plus `robots.txt` and a
  generated `sitemap.xml`.
- Unit test suite covering the logic behind every tool.
- Privacy policy, terms, about and contact pages.
- MIT licence, contribution guide, code of conduct, security policy and GitHub templates.

### Known limitations

- Network tools (DNS, IP lookup, HTTP headers, TLS certificate, public IP) are listed as planned and
  are not implemented. They need a serverless backend that validates input and rate-limits requests.
- `sitemap.xml` and canonical URLs point at the Vercel deployment until the custom domain is set.

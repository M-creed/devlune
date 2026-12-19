# DevLune

A free, privacy-first developer toolkit. Everything developers need, in one place.

DevLune collects the small, repetitive tasks that break focus — formatting JSON, encoding a
string, generating a UUID, testing a regex, decoding a token — into one fast interface that runs
entirely in your browser. No account, no uploads, no tracking, no ads.

- **27 working tools** across eight categories
- **Local by default**: every tool that ships today processes data in the browser
- **Dark and light themes**, with a system option
- **Free and open source** under the MIT licence

## Live site

https://devlune.vercel.app

The site URL lives in one place: the `VITE_SITE_URL` environment variable. Canonical links, Open
Graph tags, `robots.txt` and `sitemap.xml` are all generated from it, so moving to a custom domain
is a one-line change plus a rebuild.

## Features

| Category      | Tools                                                                        |
| ------------- | ---------------------------------------------------------------------------- |
| JSON          | Formatter, validator, minifier, tree viewer                                  |
| Encoding      | Base64, URL, HTML entities, Unicode                                          |
| Generators    | UUID, password, lorem ipsum, timestamp, colour, hash                         |
| Regex         | Regex tester with capture groups and a worker timeout                        |
| Database      | SQL formatter, SQL explainer, MongoDB ObjectId decoder                       |
| Linux         | Cron generator, file permissions calculator, Nginx helper, command reference |
| Security      | JWT decoder, password strength, security headers, hash identifier            |
| Web & network | URL parser (DNS, IP, headers and TLS are planned with a backend)             |

Every tool page states where its processing happens, shows usage instructions and reports errors
with a reason instead of failing silently.

## Technology stack

- React 19 + TypeScript (strict)
- Vite
- Tailwind CSS v4
- React Router
- Lucide icons
- Vitest for unit tests
- ESLint and Prettier

## Getting started

```bash
git clone https://github.com/M-creed/devlune.git
cd devlune
npm install
cp .env.example .env.local   # optional, defaults to the Vercel URL
npm run dev
```

The dev server prints the local URL, usually http://localhost:5173.

## Scripts

| Script               | What it does                                                |
| -------------------- | ----------------------------------------------------------- |
| `npm run dev`        | Start the Vite dev server                                   |
| `npm run build`      | Generate the sitemap and tool sizes, type-check, then build |
| `npm run preview`    | Serve the production build locally                          |
| `npm test`           | Run the unit test suite once                                |
| `npm run test:watch` | Run tests in watch mode                                     |
| `npm run lint`       | Run ESLint                                                  |
| `npm run format`     | Format with Prettier                                        |
| `npm run typecheck`  | Type-check without emitting                                 |
| `npm run sitemap`    | Regenerate `public/sitemap.xml` and `robots.txt`            |

## Environment

| Variable        | Purpose                                                           | Default                      |
| --------------- | ----------------------------------------------------------------- | ---------------------------- |
| `VITE_SITE_URL` | Public origin used for canonical URLs, Open Graph and the sitemap | `https://devlune.vercel.app` |

No secret is needed to run or build the site. Never commit `.env` files; `.env.example` documents
the variables instead.

## Testing

```bash
npm test
```

The suite covers the pure logic behind every tool: JSON parsing and error positions, Base64 and
Unicode round-trips, URL parsing, colour conversion, cron validation and description, permission
notation, SQL formatting and clause splitting, JWT decoding, regex limits, password strength and
the tool registry itself.

## Deployment

The site is a static build, deployed on Vercel from this repository.

1. Import the repository into Vercel.
2. Framework preset: Vite. Build command `npm run build`, output directory `dist`.
3. Set `VITE_SITE_URL` to the production origin.
4. Deploy.

`vercel.json` adds the SPA rewrite and the security headers (CSP, HSTS, frame options, referrer
policy, permissions policy).

## Privacy and security

- No analytics, no advertising, no third-party scripts and no third-party fonts.
- Tool input is processed in the browser and never uploaded.
- Preferences (theme, favourites, recent tools) are stored in `localStorage` and can be cleared
  from the tools directory.
- See [PRIVACY.md](docs/security/privacy.md) for the full statement and [SECURITY.md](SECURITY.md)
  for how to report a vulnerability.

## Contributing

Bug reports, tool suggestions and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md)
before opening a pull request, and follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Licence

MIT. See [LICENSE](LICENSE).

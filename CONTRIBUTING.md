# Contributing to DevLune

Thanks for wanting to help. This project stays useful by keeping two promises: every tool works,
and nothing you paste leaves the browser unless the page says so.

## Before you start

- Open an issue describing the bug or the tool you want to add.
- For a new tool, say which category it belongs to and whether it can run entirely in the browser.
  Network tools need a backend and are not accepted as front-end placeholders.
- Small fixes (typos, copy, accessibility) can go straight to a pull request.

## Development

```bash
npm install
npm run dev
```

## Standards

- TypeScript strict mode. No `any` and no `@ts-ignore`.
- Every tool has a pure function in `src/lib/` with unit tests in `tests/unit/`.
- Validate input, handle empty input and report errors with a reason. Never return a plausible guess.
- No new runtime dependency without a reason in the pull request.
- No secrets, tokens or personal data in the repository, the code or the tests.
- User-facing text is professional English, proofread, with consistent terminology.

## Adding a tool

1. Add the metadata to `src/data/tool-meta.ts` (slug, name, category, description, summary, keywords).
2. Put the logic in `src/lib/` and the interface in `src/features/<category>/`.
3. Register the component in `src/data/tool-components.tsx`.
4. Add usage steps to `src/data/tool-guides.ts`.
5. Write unit tests for the logic, including empty, invalid and Unicode input.
6. Run `npm run build`, `npm test`, `npm run lint` and `npm run format:check`.

## Pull requests

- One change per pull request, with a short description of what it does and how you tested it.
- Include the commands you ran and their result.
- Screenshots for visible changes, at mobile and desktop width.
- Do not claim a test or a deploy you did not run.

## Code of Conduct

By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

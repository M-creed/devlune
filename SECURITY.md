# Security policy

## Reporting a vulnerability

Please do not open a public issue for a security problem. Use GitHub's private vulnerability
reporting on this repository (Security → Report a vulnerability), or contact a maintainer directly.

Include:

- what the issue is and where it is,
- how to reproduce it,
- what an attacker could do with it,
- any suggested fix.

You can expect an acknowledgement within a few days. Please give the project reasonable time to fix
the issue before disclosing it publicly.

## Scope

In scope:

- Cross-site scripting or injection in the application.
- Leaks of data that a tool promises to keep local.
- Content Security Policy or header bypasses on the deployed site.
- Dependency vulnerabilities with a realistic exploit path.

Out of scope:

- Reports from automated scanners without a demonstrated impact.
- Missing headers on non-production deployments.
- Issues that require a compromised device or browser extension.

## Design commitments

- Every tool available today processes data in the browser.
- No secrets in the repository. Configuration is public and documented in `.env.example`.
- User input is rendered as text, never as HTML.
- The regex tester runs patterns in a Web Worker with a timeout to limit catastrophic backtracking.

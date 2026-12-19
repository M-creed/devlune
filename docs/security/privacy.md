# Privacy

DevLune has no accounts, no analytics and no tracking. This page describes exactly what happens to
your data.

## What is processed

- **Tool input.** Everything you paste into a tool is handled by that tool's code in your browser.
  It is not transmitted to DevLune and it is not stored.
- **Local preferences.** Three values are stored in your browser's `localStorage`:
  `devlune.theme` (light, dark or system), `devlune.favorites` (starred tools) and
  `devlune.recent` (up to eight recently opened tools). They are not cookies and they are never
  sent anywhere.
- **No tracking.** There are no analytics scripts, advertising scripts, tracking pixels, social
  embeds or third-party fonts.

## External requests

None of the tools available today contact an external service. The application loads its own
JavaScript, CSS and icon files from its own domain.

Five network tools are on the roadmap and labelled as planned: DNS lookup, IP lookup, HTTP headers,
TLS certificate information and public IP. When they ship, each page will state which external
service it contacts and what is sent, and requests will go through a DevLune backend that validates
and rate-limits them.

## Hosting

The site is served as static files by Vercel. Like any host, Vercel processes standard request
information such as IP address, requested page, time and user agent, and may keep short-lived logs
for security and abuse prevention. DevLune adds no logging of its own, and no tool input ever reaches
the server because tool input is never sent to it.

## Clearing local data

Use the "Clear local preferences" button on the tools directory, or clear site data for the domain
in your browser settings. Both remove the theme, favourites and recent tools immediately.

## Changes

If a change affects what is processed or stored, this document and the public privacy page will be
updated before the change ships.

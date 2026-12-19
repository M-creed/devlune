import { Link } from 'react-router-dom';
import { site } from '../config/site';
import { useSeo } from '../lib/seo';

export function PrivacyPage() {
  useSeo({
    title: 'Privacy policy',
    description:
      'What DevLune processes, what it stores in your browser, which tools make external requests and how to clear local data.',
    path: '/privacy',
  });

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="prose-page mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight">Privacy policy</h1>
        <p className="mt-2 text-sm text-muted">Last updated: 19 December 2026</p>

        <h2>The short version</h2>
        <p>
          DevLune has no accounts and no analytics. Everything you type into a tool is processed in
          your browser and is never uploaded to us. The only information the site keeps is stored
          locally in your own browser: your theme choice, your favourites and a short list of
          recently opened tools.
        </p>

        <h2>What we process</h2>
        <ul>
          <li>
            <strong>Tool input.</strong> Text you paste into a tool is handled in your browser by
            that tool's code. It is not transmitted to DevLune and it is not stored.
          </li>
          <li>
            <strong>Local preferences.</strong> The site stores three values in your browser's
            localStorage: <code>devlune.theme</code> (light, dark or system),{' '}
            <code>devlune.favorites</code> (the tools you starred) and <code>devlune.recent</code>{' '}
            (up to eight recently opened tools). These are not cookies and they are not sent
            anywhere.
          </li>
          <li>
            <strong>No tracking.</strong> There are no analytics scripts, advertising scripts,
            third-party fonts, tracking pixels or social embeds on this site.
          </li>
        </ul>

        <h2>External requests</h2>
        <p>
          None of the tools available today contact an external service. The application loads its
          own JavaScript, CSS and icon files from this domain only.
        </p>
        <p>
          Five network tools are on the roadmap and are clearly labelled as planned: DNS lookup, IP
          lookup, HTTP headers, TLS certificate information and public IP. When they ship, each page
          will state which external service it contacts, what is sent, and why. They will run
          through a DevLune backend that validates and rate-limits requests.
        </p>

        <h2>Hosting and server logs</h2>
        <p>
          The site is served as static files by Vercel. Like any web host, Vercel processes standard
          request information such as your IP address, the page requested, the time and your
          browser's user agent, and may keep short-lived logs for security and abuse prevention.
          DevLune does not add its own logging, and no tool input ever reaches the server because
          tool input is never sent to the server in the first place.
        </p>

        <h2>Your control over local data</h2>
        <p>
          You can clear everything DevLune stores in two ways: use the "Clear local preferences"
          button on the tools directory, or clear site data for this domain in your browser
          settings. Both remove your theme choice, favourites and recent tools immediately. Nothing
          is kept on a server, so there is nothing else to delete.
        </p>

        <h2>Children</h2>
        <p>
          DevLune is a developer tool intended for a general professional audience and is not
          directed at children under 13.
        </p>

        <h2>Changes</h2>
        <p>
          If a future change affects what is processed or stored, this page will be updated before
          the change ships. The source code for the site is public, so the implementation can be
          compared with this policy at any time.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy can go to the project's issue tracker, linked from the{' '}
          <Link to="/contact">contact page</Link>. The code is at{' '}
          <a href={site.github} target="_blank" rel="noreferrer noopener">
            {site.github.replace('https://', '')}
          </a>
          .
        </p>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { site } from '../config/site';
import { useSeo } from '../lib/seo';
import { useTr } from '../i18n';

export function PrivacyPage() {
  const tr = useTr();
  useSeo({
    title: 'Privacy policy',
    description:
      'What DevLune processes, what it stores in your browser, which tools make external requests and how to clear local data.',
    path: '/privacy',
  });

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="prose-page mx-auto max-w-3xl" dir="ltr">
        <h1 className="h-page">{tr('Privacy policy')}</h1>
        <p className="mt-2 text-sm text-muted">{tr('Last updated: 20 December 2026')}</p>

        <h2>{tr('The short version')}</h2>
        <p>
          {tr(
            'DevLune has no accounts, and it does not follow you around the web. It counts page views with Vercel Web Analytics, a cookieless counter that records totals rather than people. Most tools process everything in your browser and never send it anywhere. The five network tools are the exception: they send one query to our own endpoint, which answers it and keeps no copy. The only information the site keeps in your own browser is your theme choice, your favourites and a short list of recently opened tools.',
          )}
        </p>

        <h2>{tr('What we process')}</h2>
        <ul>
          <li>
            <strong>{tr('Tool input, local tools.')}</strong>{' '}
            {tr(
              "Text you paste into a local tool is handled in your browser by that tool's code. It is not transmitted to DevLune and it is not stored.",
            )}
          </li>
          <li>
            <strong>{tr('Server-assisted queries.')}</strong>{' '}
            {tr(
              'Five tools cannot run in a browser on their own: DNS Lookup, IP Lookup, HTTP Headers Checker, SSL/TLS Certificate Checker and My Public IP. For those, the query you enter (a domain, an IP address, a URL or a host name) is sent to a DevLune endpoint at',
            )}{' '}
            <code>/api</code>{' '}
            {tr(
              'on this domain. The endpoint validates it, refuses loopback, private, link-local and cloud metadata addresses, makes the lookup or connection, and returns the answer. It does not log the query, store it, or tie it to an identifier, and the answer is never cached between visitors.',
            )}
          </li>
          <li>
            <strong>{tr('Local preferences.')}</strong>{' '}
            {tr("The site stores three values in your browser's localStorage:")}{' '}
            <code>devlune.theme</code> {tr('(light, dark or system),')}{' '}
            <code>devlune.favorites</code> {tr('(the tools you starred) and')}{' '}
            <code>devlune.recent</code>{' '}
            {tr(
              '(up to eight recently opened tools). These are not cookies and they are not sent anywhere.',
            )}
          </li>
          <li>
            <strong>{tr('Page views.')}</strong>{' '}
            {tr(
              'The site counts page views with Vercel Web Analytics. A visit records the page address, the site you arrived from, your approximate location (country and city), your browser, operating system and device type, and the time. Vercel tells visits apart with a temporary hash of the request instead of a cookie, and discards it within 24 hours. The numbers are aggregate: they are not tied to an account, to your IP address or to anything you type into a tool, with one exception. The text you type in the tools directory search box is part of the page address, so it is recorded with that view. There are no advertising scripts, third-party fonts, tracking pixels or social embeds on this site.',
            )}
          </li>
        </ul>

        <h2>{tr('External requests')}</h2>
        <p>
          {tr(
            'Local tools contact nothing. The application loads its own JavaScript, CSS and icon files from this domain only, including the page-view script.',
          )}
        </p>
        <p>
          {tr(
            'The five server-assisted tools make their requests from our endpoint, not from your browser:',
          )}
        </p>
        <ul>
          <li>
            <strong>DNS Lookup</strong>{' '}
            {tr(
              'asks Google Public DNS over HTTPS, with Cloudflare as a fallback. The domain and record type are sent.',
            )}
          </li>
          <li>
            <strong>IP Lookup</strong>{' '}
            {tr('asks ipwho.is, with ip-api.com as a fallback. The address you enter is sent.')}
          </li>
          <li>
            <strong>HTTP Headers Checker</strong> {tr('and')}{' '}
            <strong>SSL/TLS Certificate Checker</strong>{' '}
            {tr('contact the host you name directly. Only the URL or host name is used.')}
          </li>
          <li>
            <strong>My Public IP</strong>{' '}
            {tr('contacts no third party: the address comes from the request itself.')}
          </li>
        </ul>
        <p>
          {tr(
            'Each tool page repeats this under the input, names the source it used under the result, and the endpoints rate-limit requests per instance to stop abuse.',
          )}
        </p>

        <h2>{tr('Hosting and server logs')}</h2>
        <p>
          {tr(
            "The site is served by Vercel. Like any web host, Vercel processes standard request information such as your IP address, the page requested, the time and your browser's user agent, and may keep short-lived logs for security and abuse prevention. DevLune adds no logging of its own, and the endpoints store nothing they are asked. One honest caveat: those platform logs can include the request URL, and for the five server-assisted tools the query is part of that URL. That is the same kind of record any web request produces, and it is why the input for those tools is limited to a domain, address, URL or host name rather than arbitrary text.",
          )}
        </p>

        <h2>{tr('Your control over local data')}</h2>
        <p>
          {tr(
            'You can clear everything DevLune stores in two ways: use the "Clear local preferences" button on the tools directory, or clear site data for this domain in your browser settings. Both remove your theme choice, favourites and recent tools immediately. The page-view totals are the only thing kept on a server, and they are not linked to you, so there is nothing else to delete.',
          )}
        </p>

        <h2>{tr('Children')}</h2>
        <p>
          {tr(
            'DevLune is a developer tool intended for a general professional audience and is not directed at children under 13.',
          )}
        </p>

        <h2>{tr('Changes')}</h2>
        <p>
          {tr(
            'If a future change affects what is processed or stored, this page will be updated before the change ships. The source code for the site is public, so the implementation can be compared with this policy at any time.',
          )}
        </p>

        <h2>{tr('Contact')}</h2>
        <p>
          {tr("Questions about this policy can go to the project's issue tracker, linked from the")}{' '}
          <Link to="/contact">{tr('contact page')}</Link>
          {tr('. The code is at')}{' '}
          <a href={site.github} target="_blank" rel="noreferrer noopener">
            {site.github.replace('https://', '')}
          </a>
          .
        </p>
      </div>
    </div>
  );
}

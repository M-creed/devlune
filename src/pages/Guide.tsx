import { Link } from 'react-router-dom';
import { ArrowRight, Keyboard, Lock, Plus, Search, ShieldAlert } from 'lucide-react';
import { site } from '../config/site';
import { availableTools } from '../data/tool-meta';
import { useSeo } from '../lib/seo';

const shortcuts = [
  { keys: 'Ctrl K / ⌘ K', action: 'Open tool search from anywhere on the site' },
  { keys: '↑ / ↓', action: 'Move through the search results' },
  { keys: 'Enter', action: 'Open the highlighted tool' },
  { keys: 'Esc', action: 'Close the search dialog' },
];

const steps = [
  {
    title: 'Find the tool',
    body: 'Search from the header, or browse the directory by category. The search matches tool names, keywords and categories, so "base64", "encode" and "encoding" all reach the same page.',
  },
  {
    title: 'Paste your input',
    body: 'Every tool has an input area and an output area side by side. On a phone they stack: input first, then the result.',
  },
  {
    title: 'Read the result, or the error',
    body: 'When a value cannot be processed, the tool says why, with the line and column where it can. It never returns a plausible guess.',
  },
  {
    title: 'Copy what you need',
    body: 'Copy buttons sit next to every output. Nothing is saved, so copy the result before you close the tab.',
  },
];

export function GuidePage() {
  useSeo({
    title: 'Guide',
    description:
      'How to use DevLune: finding a tool, running it, keyboard shortcuts, what runs locally and what uses the server, and how to add a tool or report a problem.',
    path: '/guide',
  });

  return (
    <div className="container-page py-8 sm:py-10">
      <div className="max-w-3xl">
        <p className="font-mono text-[0.7rem] text-muted">guide</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          How to use DevLune
        </h1>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
          DevLune is a set of small developer tools that open in a browser tab. There is nothing to
          install and no account to create. Most tools run entirely in your browser and never send
          what you paste anywhere. The five network tools are the exception: they send one query to
          an endpoint on this domain, which answers it and keeps no copy. This page explains how the
          site works, how to move around it quickly, and how to add a tool if one is missing.
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="space-y-4">
          <section className="card-c" aria-labelledby="what">
            <h2 id="what" className="text-[0.95rem] font-semibold">
              What DevLune is
            </h2>
            <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">
              {availableTools.length} utilities for the work between the interesting parts:
              formatting a JSON payload before you send it, decoding a token to see why it expired,
              generating a UUID for a fixture, checking what 755 actually grants, resolving a domain
              or reading a certificate. Each one is a page with an input, an output, and the
              explanation you would otherwise search for.
            </p>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
              Tools are grouped into eight categories: database, Linux, security, web and network,
              JSON, encoding, generators and regex. The{' '}
              <Link to="/tools" className="text-brand hover:underline">
                tools directory
              </Link>{' '}
              lists all of them with a search box and category filters.
            </p>
          </section>

          <section className="card-c" aria-labelledby="using">
            <h2 id="using" className="text-[0.95rem] font-semibold">
              Running a tool
            </h2>
            <ol className="mt-2 space-y-2.5">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span className="font-mono text-[0.72rem] text-brand">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="text-[0.85rem] font-medium">{step.title}</p>
                    <p className="text-[0.83rem] leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="card-c" aria-labelledby="local">
            <h2 id="local" className="flex items-center gap-2 text-[0.95rem] font-semibold">
              <Lock size={15} className="text-ok" /> What runs locally, and what does not
            </h2>
            <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">
              Each tool is JavaScript that runs in the page you are looking at. Formatting JSON is{' '}
              <code className="rounded bg-surface-2 px-1 py-0.5 font-mono text-[0.78rem]">
                JSON.parse
              </code>{' '}
              and{' '}
              <code className="rounded bg-surface-2 px-1 py-0.5 font-mono text-[0.78rem]">
                JSON.stringify
              </code>
              , hashing is the browser's Web Crypto API, and the regex tester runs in a Web Worker
              so a slow pattern cannot freeze the page. None of that needs a server, so none of it
              sends your input anywhere.
            </p>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
              You do not have to take that on trust. Open your browser's developer tools, switch to
              the Network tab, and use a local tool: you will see no request carrying your input.
              The site loads its own files and nothing else.
            </p>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
              Five network tools are the exception, because a browser cannot make DNS queries, read
              another site's response headers or open a TLS connection on its own: DNS Lookup, IP
              Lookup, HTTP Headers Checker, SSL/TLS Certificate Checker and My Public IP. Each of
              those sends one query to a DevLune endpoint under{' '}
              <code className="rounded bg-surface-2 px-1 py-0.5 font-mono text-[0.78rem]">
                /api
              </code>
              , which validates the input, refuses private and internal addresses, and keeps no log
              and no copy of the query. The page for each of those tools names the service it
              contacts and what is sent.
            </p>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
              The only data the site stores is in your own browser: your theme, your favourites and
              a short list of recently opened tools. Clear them from the tools directory whenever
              you like. The{' '}
              <Link to="/privacy" className="text-brand hover:underline">
                privacy policy
              </Link>{' '}
              has the full detail.
            </p>
          </section>

          <section className="card-c" aria-labelledby="shortcuts">
            <h2 id="shortcuts" className="flex items-center gap-2 text-[0.95rem] font-semibold">
              <Keyboard size={15} className="text-brand" /> Keyboard shortcuts
            </h2>
            <table className="mt-2 w-full text-left text-[0.83rem]">
              <thead>
                <tr className="text-[0.68rem] uppercase tracking-wider text-muted">
                  <th className="py-1.5 pr-3 font-medium">Keys</th>
                  <th className="py-1.5 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {shortcuts.map((shortcut) => (
                  <tr key={shortcut.keys} className="border-t border-line">
                    <td className="py-1.5 pr-3 font-mono text-[0.75rem] text-fg">
                      {shortcut.keys}
                    </td>
                    <td className="py-1.5 text-muted">{shortcut.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-[0.78rem] text-muted">
              Shortcuts work on the search dialog. On a phone, the search button in the header opens
              the same dialog.
            </p>
          </section>

          <section className="card-c" aria-labelledby="contribute">
            <h2 id="contribute" className="flex items-center gap-2 text-[0.95rem] font-semibold">
              <Plus size={15} className="text-brand" /> Adding a tool or reporting a problem
            </h2>
            <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">
              DevLune is open source under the MIT licence. If a tool you use daily is missing, open
              an issue describing the task it would replace and what you use today. If something is
              broken, include the input (when it is not sensitive), what you expected, what
              happened, and your browser.
            </p>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">
              Pull requests are welcome. A new tool needs its logic in{' '}
              <code className="rounded bg-surface-2 px-1 py-0.5 font-mono text-[0.78rem]">
                src/lib
              </code>{' '}
              with unit tests, an entry in the tool registry, and a usage guide. The{' '}
              <a
                href={`${site.github}/blob/main/CONTRIBUTING.md`}
                target="_blank"
                rel="noreferrer noopener"
                className="text-brand hover:underline"
              >
                contribution guide
              </a>{' '}
              has the steps.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={site.githubIssues}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-sm"
              >
                Open an issue <ArrowRight size={13} />
              </a>
              <a
                href={`${site.github}/security/advisories/new`}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-sm"
              >
                <ShieldAlert size={13} /> Report a vulnerability
              </a>
            </div>
          </section>
        </div>

        <aside className="space-y-3">
          <section className="card-c">
            <h2 className="flex items-center gap-2 text-[0.85rem] font-semibold">
              <Search size={14} className="text-brand" /> Start somewhere
            </h2>
            <ul className="mt-1.5 space-y-1">
              {[
                { slug: 'json-formatter', name: 'JSON Formatter' },
                { slug: 'base64-encoder', name: 'Base64 Encoder' },
                { slug: 'regex-tester', name: 'Regex Tester' },
                { slug: 'jwt-decoder', name: 'JWT Decoder' },
                { slug: 'cron-generator', name: 'Cron Generator' },
              ].map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/tools/${item.slug}`}
                    className="block rounded px-1 py-1 font-mono text-[0.75rem] text-fg-soft hover:bg-surface-2 hover:text-fg"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section className="card-c">
            <h2 className="text-[0.85rem] font-semibold">What changed</h2>
            <p className="text-[0.8rem] leading-relaxed text-muted">
              Every release is documented on the{' '}
              <Link to="/changelog" className="text-brand hover:underline">
                changelog page
              </Link>
              , with the same notes that go into the GitHub release.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}

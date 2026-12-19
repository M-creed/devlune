import { Link } from 'react-router-dom';
import { Lock, Sparkles, Wrench } from 'lucide-react';
import { site } from '../config/site';
import { availableTools, categories } from '../data/tool-meta';
import { useSeo } from '../lib/seo';

export function AboutPage() {
  useSeo({
    title: 'About',
    description:
      'Why DevLune exists: a free, privacy-first developer toolkit, local-first by design, with no accounts, no tracking and no stored queries.',
    path: '/about',
  });

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight">About DevLune</h1>
        <p className="mt-4 text-base leading-relaxed text-fg-soft">
          DevLune is a free developer toolkit: a single place for the small, repetitive tasks that
          break focus, such as formatting a JSON payload, decoding a token, generating a UUID or
          checking a cron expression. It started as a simple question: why does every one of those
          tasks mean opening a different website, often one covered in ads, that asks you to paste
          your data into a server you know nothing about?
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="card p-4">
            <Sparkles size={18} className="text-brand" />
            <p className="mt-2 text-2xl font-semibold">{availableTools.length}</p>
            <p className="text-xs text-muted">working tools</p>
          </div>
          <div className="card p-4">
            <Wrench size={18} className="text-brand" />
            <p className="mt-2 text-2xl font-semibold">{categories.length}</p>
            <p className="text-xs text-muted">categories</p>
          </div>
          <div className="card p-4">
            <Lock size={18} className="text-brand" />
            <p className="mt-2 text-2xl font-semibold">
              {availableTools.filter((tool) => tool.processing === 'local').length}
            </p>
            <p className="text-xs text-muted">run in your browser</p>
          </div>
        </div>

        <div className="prose-page mt-8">
          <h2>How it works</h2>
          <p>
            DevLune is a single-page application built with React, TypeScript, Vite and Tailwind
            CSS. Most tools run entirely in your browser: parsing, formatting, hashing and
            generation all use browser APIs such as the Web Crypto API. There is no account system
            and no database, and nothing you paste into a local tool is sent anywhere.
          </p>
          <p>
            Five tools genuinely need a server, because a browser cannot query DNS, read another
            site's response headers or inspect a TLS certificate: DNS Lookup, IP Lookup, HTTP
            Headers Checker, SSL/TLS Certificate Checker and My Public IP. Each one is marked{' '}
            <span className="badge ml-1.5 align-middle">server-assisted</span> in the directory and
            on its own page, which also says what is sent and which service answers. They run
            through one endpoint on this domain that validates the input, refuses loopback, private,
            link-local and cloud metadata addresses, limits redirects, times out, and keeps no copy
            of the query.
          </p>

          <h2>Principles</h2>
          <ul>
            <li>
              <strong>Free, without a catch.</strong> No account, no trial, no usage cap and no
              advertising.
            </li>
            <li>
              <strong>Local by default.</strong> If a tool ever needs to talk to a server, the page
              says so before you use it.
            </li>
            <li>
              <strong>Honest output.</strong> Errors are reported with a reason. A tool that cannot
              do something correctly says so instead of returning a plausible guess.
            </li>
            <li>
              <strong>Open source.</strong> The code is public under the MIT licence, so the claims
              on this site can be checked against what actually runs.
            </li>
          </ul>

          <h2>Built in the open</h2>
          <p>
            The source code lives at{' '}
            <a href={site.github} target="_blank" rel="noreferrer noopener">
              github.com/M-creed/devlune
            </a>
            . Bug reports, tool suggestions and pull requests are welcome. If a tool you use daily
            is missing, open an issue and describe the workflow it would replace.
          </p>

          <h2>Contact</h2>
          <p>
            Feedback and questions go through the project's GitHub issues. See the{' '}
            <Link to="/contact">contact page</Link> for details.
          </p>
        </div>
      </div>
    </div>
  );
}

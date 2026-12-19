import { MessageSquare, ShieldAlert } from 'lucide-react';
import { site } from '../config/site';
import { useSeo } from '../lib/seo';
import { GitHubIcon } from '../components/common/GitHubIcon';

export function ContactPage() {
  useSeo({
    title: 'Contact',
    description:
      'Report a bug, suggest a tool or report a security issue in DevLune through the public issue tracker.',
    path: '/contact',
  });

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
        <p className="mt-3 text-base leading-relaxed text-fg-soft">
          DevLune is a small open-source project, so all communication happens in the public issue
          tracker. That keeps answers searchable for everyone who hits the same problem.
        </p>

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <a
            href={site.githubIssues}
            target="_blank"
            rel="noreferrer noopener"
            className="card group p-5 transition-colors hover:border-brand-line hover:bg-surface-2"
          >
            <MessageSquare size={20} className="text-brand" />
            <h2 className="mt-3 text-base font-semibold">Report a bug or suggest a tool</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Open an issue with the tool name, what you expected and what happened. Include the
              input if it is not sensitive.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-brand">
              <GitHubIcon size={14} /> Open the issue tracker
            </span>
          </a>

          <div className="card p-5">
            <ShieldAlert size={20} className="text-brand" />
            <h2 className="mt-3 text-base font-semibold">Security issues</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              If you find a vulnerability, please do not open a public issue. Use GitHub's private
              vulnerability reporting on the repository instead, and give the project time to
              respond before disclosing it.
            </p>
            <a
              href={`${site.github}/security/advisories/new`}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-brand"
            >
              <GitHubIcon size={14} /> Private report
            </a>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted">
          There is no mailing list and no newsletter. If you want to follow the project, star or
          watch the repository on GitHub.
        </p>
      </div>
    </div>
  );
}

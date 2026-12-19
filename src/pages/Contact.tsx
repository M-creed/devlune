import { MessageSquare, ShieldAlert } from 'lucide-react';
import { site } from '../config/site';
import { useSeo } from '../lib/seo';
import { useI18n } from '../i18n';
import { GitHubIcon } from '../components/common/GitHubIcon';

export function ContactPage() {
  const { t } = useI18n();
  const c = t.contactPage;

  useSeo({ title: c.seoTitle, description: c.seoDescription, path: '/contact' });

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <h1 className="h-page">{c.title}</h1>
        <p className="mt-3 text-base leading-relaxed text-fg-soft">{c.intro}</p>

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <a
            href={site.githubIssues}
            target="_blank"
            rel="noreferrer noopener"
            className="card group p-5 transition-colors hover:border-brand-line hover:bg-surface-2"
          >
            <MessageSquare size={20} className="text-brand" />
            <h2 className="mt-3 h-section">{c.bugTitle}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">{c.bugBody}</p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-brand">
              <GitHubIcon size={14} /> {c.bugLink}
            </span>
          </a>

          <div className="card p-5">
            <ShieldAlert size={20} className="text-brand" />
            <h2 className="mt-3 h-section">{c.securityTitle}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">{c.securityBody}</p>
            <a
              href={`${site.github}/security/advisories/new`}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-brand"
            >
              <GitHubIcon size={14} /> {c.securityLink}
            </a>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted">{c.noMailingList}</p>
      </div>
    </div>
  );
}

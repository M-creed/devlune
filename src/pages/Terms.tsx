import { site } from '../config/site';
import { useSeo } from '../lib/seo';
import { EnglishOnlyNotice } from '../components/common/EnglishOnlyNotice';

export function TermsPage() {
  useSeo({
    title: 'Terms of use',
    description:
      'The terms that apply when you use DevLune: free to use, provided as is, and no warranty on generated output.',
    path: '/terms',
  });

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="prose-page mx-auto max-w-3xl" dir="ltr">
        <h1 className="h-page">Terms of use</h1>
        <EnglishOnlyNotice />
        <p className="mt-2 text-sm text-muted">Last updated: 19 December 2026</p>

        <h2>Using DevLune</h2>
        <p>
          DevLune is free to use for personal and commercial work. You do not need an account. You
          may link to any tool, and you may use the output of a tool in your own projects without
          attribution.
        </p>

        <h2>Provided as is</h2>
        <p>
          The tools are provided "as is", without warranty of any kind, express or implied. Output
          is produced by deterministic code, but you remain responsible for checking anything you
          rely on. Do not use a result from this site as the only check on a security decision, a
          production configuration, a permission change or a legal or financial document.
        </p>

        <h2>No professional advice</h2>
        <p>
          The security, Linux, database and networking tools are educational aids. They do not
          replace testing against your own environment, and they do not constitute security, legal
          or professional advice.
        </p>

        <h2>Acceptable use</h2>
        <ul>
          <li>Do not attempt to disrupt the site or the service that hosts it.</li>
          <li>Do not use the site to process material you have no right to process.</li>
          <li>
            Do not present DevLune as your own product or use its name in a way that suggests
            endorsement.
          </li>
        </ul>

        <h2>Open source</h2>
        <p>
          The source code is released under the MIT licence at{' '}
          <a href={site.github} target="_blank" rel="noreferrer noopener">
            {site.github.replace('https://', '')}
          </a>
          . The licence governs your use of the code. These terms govern your use of this hosted
          instance.
        </p>

        <h2>Changes</h2>
        <p>
          The tool set and these terms may change as the project develops. Material changes will be
          reflected on this page with a new date.
        </p>
      </div>
    </div>
  );
}

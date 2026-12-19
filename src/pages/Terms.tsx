import { site } from '../config/site';
import { useSeo } from '../lib/seo';
import { useTr } from '../i18n';

export function TermsPage() {
  const tr = useTr();
  useSeo({
    title: 'Terms of use',
    description:
      'The terms that apply when you use DevLune: free to use, provided as is, and no warranty on generated output.',
    path: '/terms',
  });

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="prose-page mx-auto max-w-3xl" dir="ltr">
        <h1 className="h-page">{tr('Terms of use')}</h1>
        <p className="mt-2 text-sm text-muted">{tr('Last updated: 19 December 2026')}</p>

        <h2>{tr('Using DevLune')}</h2>
        <p>
          {tr(
            'DevLune is free to use for personal and commercial work. You do not need an account. You may link to any tool, and you may use the output of a tool in your own projects without attribution.',
          )}
        </p>

        <h2>{tr('Provided as is')}</h2>
        <p>
          {tr(
            'The tools are provided "as is", without warranty of any kind, express or implied. Output is produced by deterministic code, but you remain responsible for checking anything you rely on. Do not use a result from this site as the only check on a security decision, a production configuration, a permission change or a legal or financial document.',
          )}
        </p>

        <h2>{tr('No professional advice')}</h2>
        <p>
          {tr(
            'The security, Linux, database and networking tools are educational aids. They do not replace testing against your own environment, and they do not constitute security, legal or professional advice.',
          )}
        </p>

        <h2>{tr('Acceptable use')}</h2>
        <ul>
          <li>{tr('Do not attempt to disrupt the site or the service that hosts it.')}</li>
          <li>{tr('Do not use the site to process material you have no right to process.')}</li>
          <li>
            {tr(
              'Do not present DevLune as your own product or use its name in a way that suggests endorsement.',
            )}
          </li>
        </ul>

        <h2>{tr('Open source')}</h2>
        <p>
          {tr('The source code is released under the MIT licence at')}{' '}
          <a href={site.github} target="_blank" rel="noreferrer noopener">
            {site.github.replace('https://', '')}
          </a>
          {tr(
            '. The licence governs your use of the code. These terms govern your use of this hosted instance.',
          )}
        </p>

        <h2>{tr('Changes')}</h2>
        <p>
          {tr(
            'The tool set and these terms may change as the project develops. Material changes will be reflected on this page with a new date.',
          )}
        </p>
      </div>
    </div>
  );
}

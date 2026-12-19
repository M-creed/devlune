import { Link } from 'react-router-dom';
import { site } from '../../config/site';
import { availableTools } from '../../data/tool-meta';
import { useI18n } from '../../i18n';
import { Logo } from './Logo';

export function Footer() {
  const { t, toolName } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-bg-elevated">
      <div className="container-page py-9">
        <div className="foot-grid-c">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <Logo size={26} />
              <span className="font-semibold tracking-tight">{site.name}</span>
            </Link>
            <p className="mt-2.5 max-w-[30ch] text-[0.8rem] leading-relaxed text-muted">
              {site.shortDescription} {t.footer.tagline}
            </p>
          </div>

          <div>
            <h2 className="foot-label">{t.footer.tools}</h2>
            {availableTools.slice(0, 4).map((tool) => (
              <Link key={tool.slug} to={`/tools/${tool.slug}`}>
                {toolName(tool)}
              </Link>
            ))}
          </div>

          <div>
            <h2 className="foot-label">{t.footer.product}</h2>
            <Link to="/tools">{t.footer.allTools}</Link>
            <Link to="/categories">{t.footer.categories}</Link>
            <Link to="/guide">{t.footer.guide}</Link>
            <Link to="/changelog">{t.footer.changelog}</Link>
            <Link to="/releases">{t.footer.releases}</Link>
            <Link to="/about">{t.footer.about}</Link>
          </div>

          <div>
            <h2 className="foot-label">{t.footer.legal}</h2>
            <Link to="/privacy">{t.footer.privacy}</Link>
            <Link to="/terms">{t.footer.terms}</Link>
            <Link to="/license">{t.footer.license}</Link>
            <a href={site.githubIssues} target="_blank" rel="noreferrer noopener">
              {t.footer.feedback}
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-1.5 border-t border-line pt-4 font-mono text-[0.68rem] text-muted sm:flex-row sm:items-center">
          <span>
            &copy; {year} {site.name} · {site.license}
          </span>
          <span className="sm:ms-auto">{t.footer.builtFor}</span>
        </div>
      </div>
    </footer>
  );
}

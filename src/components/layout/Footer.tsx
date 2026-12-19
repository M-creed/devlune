import { Link } from 'react-router-dom';
import { site } from '../../config/site';
import { availableTools } from '../../data/tool-meta';
import { Logo } from './Logo';

export function Footer() {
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
              {site.shortDescription} No account, no tracking, no stored queries.
            </p>
          </div>

          <div>
            <h2 className="foot-label">Tools</h2>
            {availableTools.slice(0, 4).map((tool) => (
              <Link key={tool.slug} to={`/tools/${tool.slug}`}>
                {tool.name}
              </Link>
            ))}
          </div>

          <div>
            <h2 className="foot-label">Product</h2>
            <Link to="/tools">All tools</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/guide">Guide</Link>
            <Link to="/changelog">Changelog</Link>
            <Link to="/releases">Releases</Link>
            <Link to="/about">About</Link>
          </div>

          <div>
            <h2 className="foot-label">Legal</h2>
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms of use</Link>
            <Link to="/license">License</Link>
            <a href={site.githubIssues} target="_blank" rel="noreferrer noopener">
              Feedback
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-1.5 border-t border-line pt-4 font-mono text-[0.68rem] text-muted sm:flex-row sm:items-center">
          <span>
            &copy; {year} {site.name} · {site.license}
          </span>
          <span className="sm:ml-auto">built for developers, no trackers</span>
        </div>
      </div>
    </footer>
  );
}

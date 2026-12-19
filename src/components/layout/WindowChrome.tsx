import { NavLink, useLocation } from 'react-router-dom';
import { site } from '../../config/site';

const links = [
  { to: '/', label: 'home' },
  { to: '/tools', label: 'tools' },
  { to: '/categories', label: 'categories' },
  { to: '/about', label: 'about' },
];

export function WindowChrome() {
  const location = useLocation();
  const path = location.pathname;
  const title =
    path === '/'
      ? 'devlune — zsh — 120×32'
      : `devlune — ${path.replace(/^\//, '') || 'home'} — zsh`;

  return (
    <div className="chrome" dir="ltr">
      <div className="container-page chrome-in">
        <span className="chrome-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="hidden truncate sm:block">{title}</span>
        <nav className="chrome-nav" aria-label="Terminal">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
          <a href={site.github} target="_blank" rel="noreferrer noopener">
            github
          </a>
        </nav>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import { site } from '../../config/site';
import { categories } from '../../data/tool-meta';
import { useI18n } from '../../i18n';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { SearchDialog } from './SearchDialog';
import { ReleasesMenu, ReleasesMenuMobile } from './ReleasesMenu';
import type { ReleaseSummary } from './ReleasesMenu';
import { LanguageMenu, LanguageMenuMobile } from './LanguageMenu';
import { useApiCall } from '../../features/web-tools/network-ui';
import { GitHubIcon } from '../common/GitHubIcon';

export function Header() {
  const { t, categoryName } = useI18n();
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [releasesLoaded, setReleasesLoaded] = useState(false);
  const releases = useApiCall<{ releases: ReleaseSummary[]; repository: string }>();

  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/tools', label: t.nav.tools },
    { to: '/categories', label: t.nav.categories },
    { to: '/guide', label: t.nav.guide },
    { to: '/about', label: t.nav.about },
  ];

  const loadReleases = () => {
    if (releasesLoaded && !releases.error) return;
    setReleasesLoaded(true);
    void releases.run('/api/releases', {});
  };
  const location = useLocation();
  const menuOpen = openAtPath === location.pathname;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="container-page flex h-14 items-center gap-3 sm:h-16">
        <Link
          to="/"
          className="flex items-center gap-2.5"
          aria-label={`${site.name} ${t.a11y.homeLink}`}
        >
          <Logo size={28} />
          <span className="text-[1.05rem] font-semibold tracking-tight">{site.name}</span>
        </Link>

        <nav className="ms-2 hidden items-center gap-1 md:flex" aria-label={t.a11y.mainNav}>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className="nav-link">
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="hidden h-9 items-center gap-2 rounded-lg border border-line bg-surface px-2.5 text-[0.8rem] text-muted transition-colors hover:border-line-strong hover:text-fg sm:flex"
            aria-label={t.a11y.searchTools}
          >
            <Search size={14} />
            <span className="pe-4">{t.a11y.searchTools}</span>
            <kbd className="rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[0.65rem] text-muted">
              Ctrl K
            </kbd>
          </button>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="btn btn-icon btn-ghost sm:hidden"
            aria-label={t.a11y.searchTools}
          >
            <Search size={17} />
          </button>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-icon btn-ghost hidden sm:inline-flex"
            aria-label={`${site.name} ${t.nav.github}`}
          >
            <GitHubIcon size={16} />
          </a>
          <ReleasesMenu releases={releases} onOpen={loadReleases} />
          <LanguageMenu />
          <ThemeToggle />
          <button
            type="button"
            className="btn btn-icon btn-ghost md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            onClick={() => setOpenAtPath(menuOpen ? null : location.pathname)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-menu" className="border-t border-line bg-bg md:hidden">
          <div className="container-page py-3">
            <nav className="flex flex-col" aria-label={t.a11y.mobileNav}>
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className="rounded-lg px-2 py-2.5 text-sm text-fg-soft hover:bg-surface-2"
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 rounded-lg px-2 py-2.5 text-sm text-fg-soft hover:bg-surface-2"
              >
                <GitHubIcon size={15} /> {t.nav.github}
              </a>
              <ReleasesMenuMobile
                releases={releases}
                onOpen={loadReleases}
                onNavigate={() => setOpenAtPath(null)}
              />
            </nav>
            <div className="mt-3 border-t border-line pt-3">
              <LanguageMenuMobile />
            </div>
            <div className="mt-3 border-t border-line pt-3">
              <p className="mb-2 px-2 font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                {t.a11y.categoriesHeading}
              </p>
              <div className="grid grid-cols-2 gap-1">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/tools?category=${category.id}`}
                    className="rounded-lg px-2 py-2 text-sm text-fg-soft hover:bg-surface-2"
                  >
                    {categoryName(category)}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Tag } from 'lucide-react';
import type { ApiCallState } from '../../features/web-tools/network-ui';
import { useI18n } from '../../i18n';

export interface ReleaseSummary {
  tag: string;
  name: string | null;
  publishedAt: string | null;
  url: string;
  prerelease: boolean;
  draft: boolean;
  notes: string;
}

export type ReleasesState = ApiCallState<{ releases: ReleaseSummary[]; repository: string }>;

function formatDate(value: string | null): string {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
}

/** One row of the list: the tag, the date and the latest badge. */
function VersionRow({
  release,
  latest,
  onNavigate,
  className,
}: {
  release: ReleaseSummary;
  latest: boolean;
  onNavigate: () => void;
  className?: string;
}) {
  const { t } = useI18n();
  return (
    <Link
      to={`/releases/${release.tag}`}
      role="menuitem"
      onClick={onNavigate}
      className={className}
    >
      <span className="flex items-baseline gap-2">
        <span className="font-mono text-[0.8rem] text-fg">{release.tag}</span>
        {latest ? (
          <span className="badge badge-ok px-1.5 py-0 font-mono text-[0.6rem] uppercase tracking-wider">
            {t.releasesMenu.latest}
          </span>
        ) : null}
        <span className="ms-auto font-mono text-[0.65rem] text-muted">
          {formatDate(release.publishedAt)}
        </span>
      </span>
    </Link>
  );
}

function LoadingRow() {
  const { t } = useI18n();
  return (
    <p
      role="status"
      className="flex items-center gap-2 px-2.5 py-2 font-mono text-[0.72rem] text-muted"
    >
      <span className="h-3 w-3 animate-spin rounded-full border-2 border-line border-t-brand" />
      {t.releasesMenu.loading}
    </p>
  );
}

function ErrorRow() {
  const { t } = useI18n();
  return (
    <p className="px-2.5 py-2 text-[0.76rem] leading-relaxed text-muted">
      {t.releasesMenu.loadError}
    </p>
  );
}

const menuItemClass =
  'flex items-center gap-2 rounded-lg px-2.5 py-2 text-[0.82rem] text-fg-soft hover:bg-surface-2 focus:bg-surface-2 focus:outline-none';

/** The desktop Releases dropdown. */
export function ReleasesMenu({
  releases,
  onOpen,
}: {
  releases: ReleasesState;
  onOpen: () => void;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const toggle = () => {
    setOpen((value) => {
      if (!value) onOpen();
      return !value;
    });
  };

  const close = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const items = menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]');
    items?.[0]?.focus();
  }, [open]);

  const onMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const items = [...(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])];
    const index = items.indexOf(document.activeElement as HTMLElement);
    if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
      return;
    }
    if (event.key === 'Tab') {
      setOpen(false);
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (items.length === 0) return;
      const next =
        event.key === 'ArrowDown'
          ? (index + 1) % items.length
          : (index - 1 + items.length) % items.length;
      items[next]?.focus();
    }
  };

  const versions = releases.data?.releases ?? [];

  return (
    <div className="relative hidden lg:block" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="releases-menu"
        aria-haspopup="true"
        aria-label={t.nav.releases}
        className="btn btn-ghost h-9 items-center gap-1.5 px-2.5 text-[0.8rem] text-muted hover:text-fg"
      >
        <Tag size={15} />
        {t.nav.releases}
        <ChevronDown
          size={13}
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          id="releases-menu"
          ref={menuRef}
          role="menu"
          aria-label={t.nav.releases}
          onKeyDown={onMenuKeyDown}
          className="absolute end-0 z-50 mt-1.5 w-64 rounded-xl border border-line bg-surface p-1.5 shadow-lg"
        >
          <Link
            role="menuitem"
            to="/releases"
            onClick={() => close(false)}
            className={menuItemClass}
          >
            <Tag size={14} className="text-muted" />
            {t.releasesMenu.allVersions}
          </Link>
          <div className="my-1 h-px bg-line" />
          {releases.loading ? <LoadingRow /> : null}
          {!releases.loading && releases.error ? <ErrorRow /> : null}
          {!releases.loading && !releases.error
            ? versions.map((release, index) => (
                <VersionRow
                  key={release.tag}
                  release={release}
                  latest={index === 0}
                  onNavigate={() => close(false)}
                  className={menuItemClass}
                />
              ))
            : null}
        </div>
      ) : null}
    </div>
  );
}

/** The same list, as an expandable group inside the mobile menu. */
export function ReleasesMenuMobile({
  releases,
  onOpen,
  onNavigate,
}: {
  releases: ReleasesState;
  onOpen: () => void;
  onNavigate: () => void;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const versions = releases.data?.releases ?? [];

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-releases"
        onClick={() => {
          if (!open) onOpen();
          setOpen((value) => !value);
        }}
        className="flex w-full items-center gap-2 rounded-lg px-2 py-2.5 text-sm text-fg-soft hover:bg-surface-2"
      >
        <Tag size={15} /> {t.nav.releases}
        <ChevronDown
          size={14}
          className={`ms-auto transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {open ? (
        <div id="mobile-releases" className="ms-4 border-s border-line ps-2">
          <Link
            to="/releases"
            onClick={onNavigate}
            className="flex items-center gap-2 rounded-lg px-2 py-2 text-[0.82rem] text-fg-soft hover:bg-surface-2"
          >
            {t.releasesMenu.allVersions}
          </Link>
          {releases.loading ? <LoadingRow /> : null}
          {!releases.loading && releases.error ? <ErrorRow /> : null}
          {!releases.loading && !releases.error
            ? versions.map((release, index) => (
                <VersionRow
                  key={release.tag}
                  release={release}
                  latest={index === 0}
                  onNavigate={onNavigate}
                  className="flex items-center gap-2 rounded-lg px-2 py-2 text-[0.82rem] text-fg-soft hover:bg-surface-2"
                />
              ))
            : null}
        </div>
      ) : null}
    </div>
  );
}

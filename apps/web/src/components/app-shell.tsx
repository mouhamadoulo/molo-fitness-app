import Link from 'next/link';
import type { ReactNode } from 'react';

const navItems = [
  {
    href: '/dashboard',
    label: 'Tableau de bord',
    icon: (
      <>
        <rect x="3" y="3" width="7" height="9" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="16" width="7" height="5" rx="1.5" />
      </>
    ),
  },
  {
    href: '/entrainements',
    label: 'Entraînements',
    icon: (
      <>
        <path d="M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11" />
      </>
    ),
  },
  {
    href: '/nutrition',
    label: 'Nutrition',
    icon: (
      <>
        <path d="M12 3c4.5 0 7 3 7 7 0 6-7 11-7 11s-7-5-7-11c0-4 2.5-7 7-7z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
  },
  {
    href: '/progres',
    label: 'Progrès',
    icon: (
      <>
        <path d="M3 17l5-5 4 4 8-9" />
        <path d="M14 7h6v6" />
      </>
    ),
  },
  {
    href: '/calendrier',
    label: 'Calendrier',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </>
    ),
  },
];

export function AppShell({
  children,
  active = '/',
}: {
  children: ReactNode;
  active?: string;
}) {
  return (
    <div className="grid min-h-screen grid-cols-[88px_1fr]">
      <aside className="sticky top-0 z-20 flex h-screen flex-col items-center border-r border-line bg-bg-2/60 py-5 backdrop-blur-xl">
        {/* Logo */}
        <Link
          href="/dashboard"
          className="group mb-7 grid h-12 w-12 cursor-pointer place-items-center rounded-xl border border-line-strong bg-surface-2 transition-colors hover:border-lime/60"
          aria-label="Molo — tableau de bord"
        >
          <span className="font-display text-[22px] font-bold tracking-tight text-ink transition-colors group-hover:text-lime">
            M<span className="text-lime">●</span>
          </span>
        </Link>

        <nav className="flex flex-1 flex-col items-center gap-2">
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.label}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                className={
                  'group relative grid h-12 w-12 cursor-pointer place-items-center rounded-xl border transition-all duration-200 ' +
                  (isActive
                    ? 'border-lime/40 bg-lime/10 text-lime'
                    : 'border-transparent text-fg-muted hover:border-line-strong hover:bg-surface-2 hover:text-ink')
                }
              >
                {isActive && (
                  <span className="pointer-events-none absolute -left-[15px] top-1/2 h-7 w-[3px] -translate-y-1/2 rounded-r-full bg-lime shadow-[0_0_12px_rgba(198,244,50,0.6)]" />
                )}
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {item.icon}
                </svg>
              </Link>
            );
          })}
        </nav>

        {/* Avatar */}
        <button
          type="button"
          aria-label="Profil utilisateur"
          className="mt-2 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line-strong bg-gradient-to-br from-volt to-volt/60 font-display text-base font-bold text-ink transition-transform hover:scale-105"
        >
          M
        </button>
      </aside>

      <main className="flex min-w-0 flex-col">{children}</main>
    </div>
  );
}

export function TopBar({
  active = 'dash',
  meta,
}: {
  active?: 'dash' | 'ses' | 'nut';
  meta?: ReactNode;
}) {
  const tabs = [
    { id: 'dash', label: 'Tableau de bord', href: '/dashboard' },
    { id: 'ses', label: 'Séance', href: '/seance' },
    { id: 'nut', label: 'Nutrition', href: '/nutrition' },
  ] as const;

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-bg/70 px-8 backdrop-blur-xl">
      <div className="flex">
        {tabs.map((t) => (
          <Link
            key={t.id}
            href={t.href}
            className={
              'relative px-5 py-4 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ' +
              (active === t.id
                ? 'text-ink'
                : 'text-fg-muted hover:text-ink')
            }
          >
            {t.label}
            {active === t.id && (
              <span className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-lime shadow-[0_0_10px_rgba(198,244,50,0.5)]" />
            )}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-muted">
        {meta ?? (
          <>
            <span className="flex items-center gap-2">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-lime"
                style={{ animation: 'molo-pulse 1.6s infinite' }}
              />
              <span className="text-ink">En direct</span>
            </span>
            <span className="hidden md:inline">Sem 17 — Push A</span>
            <span className="hidden md:inline">26.04.26 / 18:42</span>
            <button
              type="button"
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-line-strong text-fg-muted transition-colors hover:border-lime/40 hover:text-ink"
              aria-label="Notifications"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
                <path d="M6 8a6 6 0 1112 0c0 7 3 9 3 9H3s3-2 3-9z" />
                <path d="M10.5 21a1.5 1.5 0 003 0" />
              </svg>
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export function StatusBar({ children }: { children?: ReactNode }) {
  return (
    <div className="flex justify-between border-t border-line bg-bg-2/40 px-8 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg-muted backdrop-blur-md">
      {children ?? (
        <>
          <span>v0.1.0 · Build 4719</span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-grass shadow-[0_0_8px_rgba(34,214,122,0.6)]" />
            <span className="text-ink">Synchronisé</span> · il y a 2 min
          </span>
        </>
      )}
    </div>
  );
}

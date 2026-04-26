import { AppShell, StatusBar, TopBar } from '@/components/app-shell';

export function SoonPage({
  active,
  topActive = 'dash',
  eyebrow,
  title,
  emTitle,
  caption,
}: {
  active: string;
  topActive?: 'dash' | 'ses' | 'nut';
  eyebrow: string;
  title: string;
  emTitle: string;
  caption: string;
}) {
  return (
    <AppShell active={active}>
      <TopBar active={topActive} />

      <section className="relative flex flex-1 flex-col justify-center overflow-hidden px-8 py-24">
        {/* Decorative gradient blobs */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-lime/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-cobalt/10 blur-3xl"
        />

        <div className="relative grid grid-cols-1 items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
              <span className="text-ink">{eyebrow}</span>
              <span className="rounded-full border border-volt/40 bg-volt/10 px-2.5 py-1 text-[10px] font-semibold text-volt">
                Bientôt
              </span>
            </div>
            <h1 className="font-display text-[clamp(56px,9vw,140px)] font-bold uppercase leading-[0.86] tracking-[-0.04em] text-ink">
              {title}
              <span className="text-gradient-lime">{emTitle}</span>
              <span className="text-volt">.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">{caption}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className="cursor-pointer rounded-xl bg-lime px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-bg transition-all hover:bg-lime/90 hover:shadow-[0_8px_30px_-6px_rgba(198,244,50,0.55)]"
              >
                Être prévenu
              </button>
              <button
                type="button"
                className="cursor-pointer rounded-xl border border-line-strong bg-surface-2 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-lime/40 hover:text-lime"
              >
                Voir la roadmap
              </button>
            </div>
          </div>

          {/* Decorative ASCII grid */}
          <div className="hidden lg:block">
            <div className="glass grid grid-cols-3 gap-1.5 rounded-2xl p-5">
              {Array.from({ length: 15 }).map((_, i) => {
                const filled = [0, 2, 4, 6, 8, 9, 11, 13].includes(i);
                const tone = i === 6 ? 'bg-volt' : i === 8 ? 'bg-cobalt' : 'bg-lime';
                return (
                  <span
                    key={i}
                    className={
                      'h-10 w-10 rounded-md ' +
                      (filled
                        ? `${tone} shadow-[0_0_8px_rgba(198,244,50,0.3)]`
                        : 'border border-line bg-surface-2')
                    }
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <StatusBar />
    </AppShell>
  );
}

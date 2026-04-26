import { AppShell, StatusBar, TopBar } from '@/components/app-shell';

const sets = [
  { ix: '01', charge: '30 kg', reps: '8', rpe: '7', state: 'done' },
  { ix: '02', charge: '32 kg', reps: '8', rpe: '8', state: 'done' },
  { ix: '03', charge: '32 kg', reps: '— —', rpe: '— —', state: 'active' },
  { ix: '04', charge: '32 kg', reps: '— —', rpe: '— —', state: 'pending' },
] as const;

export default function SeancePage() {
  return (
    <AppShell active="/entrainements">
      <TopBar
        active="ses"
        meta={
          <>
            <span className="flex items-center gap-2">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-volt"
                style={{ animation: 'molo-pulse 1.4s infinite' }}
              />
              <span className="text-ink">Séance en cours</span>
            </span>
            <span className="hidden md:inline">Push A · exercice 02 / 04</span>
            <span className="hidden md:inline">26.04.26 / 18:42</span>
          </>
        }
      />

      <div className="grid flex-1 grid-cols-1 lg:grid-cols-[1.25fr_1fr]">
        {/* Left: timer */}
        <div className="flex flex-col border-b border-line p-8 lg:border-b-0 lg:border-r">
          <header className="mb-4 flex items-start justify-between gap-4">
            <div>
              <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-volt"
                  style={{ animation: 'molo-pulse 1.4s infinite' }}
                />
                Repos en cours · 02 / 04
              </div>
              <h1 className="font-display text-[44px] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
                Développé incliné
              </h1>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-fg-muted">
                Haltères · pectoraux haut · 32 kg
              </p>
            </div>
            <div className="glass rounded-xl px-4 py-3 text-right">
              <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-fg-muted">
                Série
              </div>
              <div className="mt-1 font-display text-[28px] font-bold leading-none tabular-nums text-ink">
                3
                <span className="ml-1 font-mono text-base font-medium text-fg-muted">/ 4</span>
              </div>
            </div>
          </header>

          {/* Timer stage */}
          <div className="relative my-4 grid min-h-[480px] flex-1 place-items-center">
            <TimerRing />
            <div className="relative z-10 text-center">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.32em] text-fg-muted">
                Repos restant
              </div>
              <div className="font-display text-[clamp(120px,15vw,210px)] font-bold leading-[0.86] tracking-[-0.05em] tabular-nums text-ink">
                01
                <span
                  className="inline-block text-volt"
                  style={{ animation: 'molo-blink 1s infinite' }}
                >
                  :
                </span>
                23
              </div>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-volt/40 bg-volt/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-volt">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3 7h7l-5.5 4 2 8L12 16l-6.5 5 2-8L2 9h7z" />
                </svg>
                Prêt à pousser ?
              </div>
              <div className="mt-6 flex justify-center gap-3">
                <TimerCtrl title="−15s">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
                    <polyline points="11 17 6 12 11 7" />
                    <polyline points="18 17 13 12 18 7" />
                  </svg>
                </TimerCtrl>
                <TimerCtrl title="Pause" primary>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
                    <line x1="9" y1="6" x2="9" y2="18" />
                    <line x1="15" y1="6" x2="15" y2="18" />
                  </svg>
                </TimerCtrl>
                <TimerCtrl title="+15s">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
                    <polyline points="13 17 18 12 13 7" />
                    <polyline points="6 17 11 12 6 7" />
                  </svg>
                </TimerCtrl>
                <TimerCtrl title="Sauter">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 4 15 12 5 20 5 4" />
                    <rect x="17" y="5" width="2" height="14" />
                  </svg>
                </TimerCtrl>
              </div>
            </div>
          </div>

          {/* Session stats */}
          <div className="grid grid-cols-3 gap-3">
            <SessionStat label="Durée séance" value="38" suffix="min" />
            <SessionStat label="Volume" value="2 480" suffix="kg" tint="text-lime" highlight />
            <SessionStat label="Cardio" value="112" suffix="bpm" tint="text-cobalt" />
          </div>
        </div>

        {/* Right: log */}
        <div className="flex flex-col p-8">
          <header className="mb-5 flex items-start justify-between">
            <div>
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                Journal des séries · A1
              </div>
              <h2 className="font-display text-[28px] font-bold uppercase leading-none tracking-[-0.02em] text-ink">
                Séries
              </h2>
            </div>
            <div className="text-right">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                RPE moyen
              </div>
              <div className="mt-1 font-display text-[28px] font-bold leading-none text-volt">8</div>
            </div>
          </header>

          {/* Sets table */}
          <div className="glass overflow-hidden rounded-xl">
            <div
              className="grid border-b border-line bg-surface-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-muted"
              style={{ gridTemplateColumns: '40px 1fr 1fr 60px 40px' }}
            >
              <SetHead label="#" />
              <SetHead label="Charge" />
              <SetHead label="Reps" />
              <SetHead label="RPE" />
              <SetHead label="" />
            </div>
            <div
              className="grid"
              style={{ gridTemplateColumns: '40px 1fr 1fr 60px 40px' }}
            >
              {sets.map((s, i) => (
                <SetRow key={s.ix} set={s} last={i === sets.length - 1} />
              ))}
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <button
              type="button"
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-lime px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-bg transition-all hover:bg-lime/90 hover:shadow-[0_8px_30px_-6px_rgba(198,244,50,0.55)]"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Valider la série
            </button>
            <button
              type="button"
              className="cursor-pointer rounded-xl border border-line-strong bg-surface-2 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-lime/40 hover:text-lime"
            >
              Notes
            </button>
          </div>

          {/* Next exercise */}
          <article className="glass mt-6 grid grid-cols-[auto_1fr] items-center gap-4 overflow-hidden rounded-2xl border border-cobalt/30 bg-gradient-to-br from-cobalt/15 via-cobalt/5 to-transparent p-5">
            <div className="grid h-[68px] w-[68px] place-items-center rounded-xl border border-cobalt/40 bg-cobalt/10 font-display text-[32px] font-bold leading-none text-cobalt">
              A2
            </div>
            <div>
              <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                Exercice suivant
              </div>
              <div className="font-display text-[22px] font-bold uppercase leading-tight text-ink">
                Développé militaire
              </div>
              <div className="mt-1 font-mono text-[11px] tracking-[0.04em] text-fg-muted">
                4 × 6 · 50 kg · repos 2&apos;00&quot;
              </div>
            </div>
          </article>
        </div>
      </div>

      <StatusBar>
        <span>Séance 04 · Push A</span>
        <span className="flex items-center gap-2">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-volt"
            style={{ animation: 'molo-pulse 1.6s infinite' }}
          />
          <span className="text-ink">Enregistrement actif</span>
        </span>
      </StatusBar>
    </AppShell>
  );
}

function TimerCtrl({
  children,
  primary,
  title,
}: {
  children: React.ReactNode;
  primary?: boolean;
  title: string;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      className={
        'grid cursor-pointer place-items-center rounded-full transition-all duration-200 ' +
        (primary
          ? 'h-20 w-20 bg-volt text-bg hover:bg-volt/90 hover:shadow-[0_10px_30px_-6px_rgba(255,106,26,0.6)] [&_svg]:h-7 [&_svg]:w-7'
          : 'h-14 w-14 border border-line-strong bg-surface-2 text-ink hover:border-lime/40 hover:bg-surface-3 hover:text-lime [&_svg]:h-5 [&_svg]:w-5')
      }
    >
      {children}
    </button>
  );
}

function TimerRing() {
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const r1 = 222;
    const r2 = i % 5 === 0 ? 206 : 214;
    const x1 = 230 + Math.cos(a) * r1;
    const y1 = 230 + Math.sin(a) * r1;
    const x2 = 230 + Math.cos(a) * r2;
    const y2 = 230 + Math.sin(a) * r2;
    return (
      <line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={i % 5 === 0 ? 'rgba(255,255,255,0.32)' : 'rgba(255,255,255,0.10)'}
        strokeWidth={i % 5 === 0 ? 1.6 : 0.8}
      />
    );
  });

  return (
    <div
      className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2"
      aria-hidden
    >
      {/* Outer halo */}
      <div className="absolute inset-0 rounded-full bg-volt/5 blur-3xl" />
      <div className="absolute inset-[40px] rounded-full border border-line-strong" />
      <div className="absolute inset-[30px] rounded-full border border-dashed border-line" />

      <svg className="absolute inset-0" viewBox="0 0 460 460">
        <defs>
          <linearGradient id="timer-grad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#ff6a1a" />
            <stop offset="100%" stopColor="#c6f432" />
          </linearGradient>
          <filter id="timer-glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {ticks}
        <circle
          cx="230"
          cy="230"
          r="218"
          stroke="url(#timer-grad)"
          strokeWidth="3.5"
          fill="none"
          strokeDasharray="1369"
          strokeDashoffset="480"
          strokeLinecap="round"
          filter="url(#timer-glow)"
          transform="rotate(-90 230 230)"
        />
      </svg>
    </div>
  );
}

function SessionStat({
  label,
  value,
  suffix,
  tint,
  highlight,
}: {
  label: string;
  value: string;
  suffix?: string;
  tint?: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={
        'glass rounded-xl px-4 py-3 ' +
        (highlight ? 'border-lime/30' : '')
      }
    >
      <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">{label}</div>
      <div className={`mt-1 font-display text-[28px] font-bold leading-none tracking-[-0.02em] ${tint ?? 'text-ink'}`}>
        {value}
        {suffix && (
          <span className="ml-1 font-mono text-xs font-medium tracking-[0.04em] text-fg-muted">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

function SetHead({ label }: { label: string }) {
  return <span className="px-3 py-2.5">{label}</span>;
}

function SetRow({
  set,
  last,
}: {
  set: { ix: string; charge: string; reps: string; rpe: string; state: 'done' | 'active' | 'pending' };
  last: boolean;
}) {
  const rowState =
    set.state === 'active'
      ? 'bg-lime/10 text-ink'
      : set.state === 'done'
        ? 'text-fg-muted'
        : 'text-fg-dim';
  const border = last ? '' : 'border-b border-line';
  const cellBase = `flex items-center px-3 py-3.5 ${rowState} ${border}`;

  return (
    <>
      <span className={`${cellBase} font-mono text-xs font-semibold`}>
        {set.state === 'active' ? <span className="text-lime">{set.ix}</span> : set.ix}
      </span>
      <span className={`${cellBase} font-mono text-sm tabular-nums`}>{set.charge}</span>
      <span className={`${cellBase} font-mono text-sm tabular-nums`}>{set.reps}</span>
      <span className={`${cellBase} font-mono text-sm tabular-nums`}>{set.rpe}</span>
      <span className={`${cellBase} grid place-items-center`}>
        {set.state === 'done' ? (
          <span className="grid h-5 w-5 place-items-center rounded-full bg-lime text-bg shadow-[0_0_8px_rgba(198,244,50,0.5)]">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </span>
        ) : (
          <span
            className={
              'h-4 w-4 rounded-full border ' +
              (set.state === 'active'
                ? 'border-lime bg-lime/20'
                : 'border-line-strong bg-surface-2')
            }
          />
        )}
      </span>
    </>
  );
}

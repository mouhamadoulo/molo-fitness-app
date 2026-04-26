import { AppShell, StatusBar, TopBar } from '@/components/app-shell';

const wodExercises = [
  { ix: 'A1', name: 'Développé incliné haltères', sets: '4 × 8', load: '32 kg', muscle: 'Pec' },
  { ix: 'A2', name: 'Développé militaire barre', sets: '4 × 6', load: '50 kg', muscle: 'Épaule' },
  { ix: 'B1', name: 'Écarté poulie haute', sets: '3 × 12', load: '14 kg', muscle: 'Pec' },
  { ix: 'B2', name: 'Élévations latérales', sets: '3 × 15', load: '8 kg', muscle: 'Delt' },
  { ix: 'C', name: 'Triceps corde', sets: '3 × 12', load: '22 kg', muscle: 'Tri' },
];

const macros = [
  { nm: 'Protéines', val: 136, target: 180, color: '#c6f432', pct: 0.76 },
  { nm: 'Glucides', val: 165, target: 265, color: '#6691ff', pct: 0.62 },
  { nm: 'Lipides', val: 52, target: 78, color: '#ff6a1a', pct: 0.67 },
];

const streakDays = [1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1];

export default function DashboardPage() {
  return (
    <AppShell active="/dashboard">
      <TopBar active="dash" />

      {/* Hero */}
      <section className="relative overflow-hidden px-8 pb-10 pt-12">
        <div className="grid grid-cols-[1fr_auto] items-end gap-10">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
              <span className="flex items-center gap-2">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-lime"
                  style={{ animation: 'molo-pulse 1.8s infinite' }}
                />
                <span className="text-ink">Bonsoir, Mouhamadou</span>
              </span>
              <span className="rounded-full border border-volt/40 bg-volt/10 px-2.5 py-1 text-[10px] font-semibold text-volt">
                Jour 47 / 90
              </span>
              <span className="rounded-full border border-lime/40 bg-lime/10 px-2.5 py-1 text-[10px] font-semibold text-lime">
                Phase hypertrophie
              </span>
            </div>

            <h1 className="font-display text-[clamp(56px,9vw,140px)] font-bold uppercase leading-[0.86] tracking-[-0.04em] text-ink">
              On y <span className="text-gradient-lime">retourne</span>
              <span className="text-volt">.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted">
              Push A te attend ce soir. Ton volume est en avance sur la semaine —{' '}
              <span className="text-ink">2 PR à portée</span>, garde la cadence.
            </p>
          </div>

          <div className="hidden md:block">
            <div className="glass rounded-2xl px-6 py-5 text-right">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                Volume cette sem.
              </div>
              <div className="mt-2 font-display text-[56px] font-bold leading-none tracking-[-0.03em] tabular-nums text-ink">
                14 290
                <span className="ml-1 align-top font-mono text-base font-semibold text-lime">kg</span>
              </div>
              <div className="mt-2 flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-grass">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 4l8 8h-5v8h-6v-8H4z" />
                </svg>
                +12.4% vs S16
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-5 px-8 pb-10">
        {/* Workout of day */}
        <article className="glass relative col-span-12 overflow-hidden rounded-2xl p-6 lg:col-span-7">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-lime/15 blur-3xl" />
          <CardHead title="Séance prévue · 18h45" badge="01 / 04" accent="lime" />

          <div className="mt-2 flex items-end justify-between gap-4">
            <h2 className="max-w-[80%] font-display text-[40px] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              Push A — Pec & Épaule
            </h2>
            <span className="rounded-lg border border-line-strong bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
              ~58 min
            </span>
          </div>

          <ul className="mt-6 divide-y divide-line">
            {wodExercises.map((ex) => (
              <li
                key={ex.ix}
                className="grid grid-cols-[40px_1fr_auto_auto] items-center gap-3 py-3"
              >
                <span className="grid h-8 w-8 place-items-center rounded-md border border-line-strong bg-surface-2 font-mono text-[11px] font-semibold tracking-tight text-lime">
                  {ex.ix}
                </span>
                <span className="font-medium text-ink">{ex.name}</span>
                <span className="rounded-md bg-surface-2 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-muted">
                  {ex.muscle}
                </span>
                <span className="font-mono text-xs text-fg-muted">
                  <span className="text-ink">{ex.sets}</span> · {ex.load}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-lime px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-bg transition-all duration-200 hover:bg-lime/90 hover:shadow-[0_8px_30px_-6px_rgba(198,244,50,0.55)]"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 4l14 8-14 8z" />
              </svg>
              Démarrer la séance
            </button>
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-line-strong bg-surface-2 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-lime/40 hover:text-lime"
            >
              Modifier
            </button>
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-line-strong bg-surface-2 px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-fg-muted transition-colors hover:text-ink"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              Différer
            </button>
          </div>
        </article>

        {/* Macros */}
        <article className="glass relative col-span-12 overflow-hidden rounded-2xl p-6 md:col-span-7 lg:col-span-5">
          <CardHead title="Macros · aujourd'hui" badge="76%" accent="volt" />

          <div className="mt-4 grid grid-cols-[170px_1fr] items-center gap-6">
            <div className="relative h-[170px] w-[170px]">
              <svg width="170" height="170" viewBox="0 0 170 170" className="-rotate-90">
                <circle cx="85" cy="85" r="74" stroke="rgba(255,255,255,0.06)" strokeWidth="6" fill="none" />
                <circle
                  cx="85"
                  cy="85"
                  r="74"
                  stroke="#c6f432"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray="465"
                  strokeDashoffset="112"
                />
                <circle cx="85" cy="85" r="62" stroke="rgba(255,255,255,0.06)" strokeWidth="6" fill="none" />
                <circle
                  cx="85"
                  cy="85"
                  r="62"
                  stroke="#6691ff"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray="389"
                  strokeDashoffset="148"
                />
                <circle cx="85" cy="85" r="50" stroke="rgba(255,255,255,0.06)" strokeWidth="6" fill="none" />
                <circle
                  cx="85"
                  cy="85"
                  r="50"
                  stroke="#ff6a1a"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray="314"
                  strokeDashoffset="104"
                />
              </svg>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <div className="font-display text-[36px] font-bold leading-none tracking-tight text-ink">
                    1820
                  </div>
                  <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">
                    / 2400 kcal
                  </div>
                  <div className="mt-1 font-mono text-[9px] tracking-[0.12em] text-lime">
                    −580 restantes
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3.5">
              {macros.map((m) => (
                <div key={m.nm} className="flex flex-col gap-1.5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-muted">
                      {m.nm}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-fg-muted">
                      <span className="font-semibold text-ink">{m.val}</span>
                      <span className="text-fg-dim"> / {m.target}g</span>
                    </span>
                  </div>
                  <span className="relative h-1.5 overflow-hidden rounded-full bg-surface-2">
                    <i
                      className="absolute inset-y-0 left-0 block rounded-full"
                      style={{
                        width: `${m.pct * 100}%`,
                        background: `linear-gradient(90deg, ${m.color}cc, ${m.color})`,
                        boxShadow: `0 0 12px ${m.color}80`,
                      }}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Streak */}
        <article className="glass relative col-span-12 overflow-hidden rounded-2xl p-6 md:col-span-5 lg:col-span-4">
          <CardHead title="Série en cours" badge="Personal Record" accent="volt" />
          <div className="mt-3 flex items-end gap-3">
            <div className="font-display text-[88px] font-bold leading-none tracking-[-0.04em] text-gradient-lime">
              12
            </div>
            <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
              jours <br />
              <span className="text-ink">consécutifs</span>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-14 gap-1" style={{ gridTemplateColumns: 'repeat(14, minmax(0,1fr))' }}>
            {streakDays.map((v, i) => (
              <span
                key={i}
                className={
                  'aspect-square rounded-[3px] ' +
                  (v
                    ? 'bg-lime/85 shadow-[0_0_8px_rgba(198,244,50,0.35)]'
                    : 'bg-surface-2 ring-1 ring-line')
                }
              />
            ))}
          </div>
          <div className="mt-3 font-mono text-[10px] tracking-[0.1em] text-fg-muted">
            14 derniers jours · objectif <span className="text-ink">30</span>
          </div>
        </article>

        {/* Weight chart */}
        <article className="glass col-span-12 rounded-2xl p-6 md:col-span-7 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
              Poids · 90 jours
            </span>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-cobalt/40 bg-cobalt/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cobalt">
                −3.4 kg
              </span>
              <span className="font-display text-[18px] font-semibold text-ink">78.6</span>
              <span className="font-mono text-[10px] text-fg-muted">kg</span>
            </div>
          </div>
          <svg className="block h-[140px] w-full" viewBox="0 0 600 140" preserveAspectRatio="none">
            <defs>
              <linearGradient id="weight-grad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#6691ff" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#6691ff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g stroke="rgba(255,255,255,0.06)" strokeDasharray="3,5">
              <line x1="0" y1="35" x2="600" y2="35" />
              <line x1="0" y1="70" x2="600" y2="70" />
              <line x1="0" y1="105" x2="600" y2="105" />
            </g>
            <path
              d="M0,38 L60,52 L120,48 L180,68 L240,64 L300,80 L360,75 L420,92 L480,88 L540,102 L600,108 L600,140 L0,140 Z"
              fill="url(#weight-grad)"
            />
            <path
              d="M0,38 L60,52 L120,48 L180,68 L240,64 L300,80 L360,75 L420,92 L480,88 L540,102 L600,108"
              fill="none"
              stroke="#6691ff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="600" cy="108" r="6" fill="#c6f432" stroke="#07090d" strokeWidth="2" />
            <circle cx="600" cy="108" r="11" fill="none" stroke="#c6f432" strokeOpacity="0.35" />
          </svg>
          <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-fg-dim">
            <span>27 jan</span>
            <span>26 fév</span>
            <span>26 mar</span>
            <span className="font-semibold text-lime">26 avr</span>
          </div>
        </article>

        {/* Quick stats */}
        <article className="glass col-span-12 rounded-2xl p-6 md:col-span-5 lg:col-span-3">
          <CardHead title="Cette semaine" badge="04 / 04" accent="lime" />
          <div className="mt-4 flex flex-col gap-4">
            <QuickStat label="Séances" value="4" suffix="/ 4" tone="lime" />
            <QuickStat label="PR cassés" value="2" tone="volt" />
            <QuickStat label="Sommeil moy." value="7" suffix="h12" tone="cobalt" />
          </div>
        </article>

        {/* Mantra */}
        <article className="relative col-span-12 overflow-hidden rounded-2xl border border-lime/30 bg-gradient-to-br from-lime/15 via-lime/5 to-transparent p-6 lg:col-span-4">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lime/15 blur-3xl" />
          <div className="relative">
            <CardHead title="Mantra du jour" badge="04 · 26" accent="lime" />
            <blockquote className="mt-3 text-[22px] font-medium leading-[1.3] tracking-tight text-ink">
              « Le poids ne ment pas — <span className="text-lime">le travail</span>, lui, parle après. »
            </blockquote>
            <div className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
              — Atelier Molo
            </div>
          </div>
        </article>
      </div>

      <StatusBar />
    </AppShell>
  );
}

function CardHead({
  title,
  badge,
  accent = 'lime',
}: {
  title: string;
  badge: string;
  accent?: 'lime' | 'volt' | 'cobalt';
}) {
  const dotClass =
    accent === 'lime'
      ? 'bg-lime'
      : accent === 'volt'
        ? 'bg-volt'
        : 'bg-cobalt';
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
        <span className={`inline-block h-1.5 w-1.5 rounded-full ${dotClass}`} />
        {title}
      </span>
      <span className="font-mono text-[10px] tracking-[0.12em] text-fg-dim">{badge}</span>
    </div>
  );
}

function QuickStat({
  label,
  value,
  suffix,
  tone = 'lime',
}: {
  label: string;
  value: string;
  suffix?: string;
  tone?: 'lime' | 'volt' | 'cobalt';
}) {
  const toneClass =
    tone === 'lime' ? 'text-lime' : tone === 'volt' ? 'text-volt' : 'text-cobalt';
  return (
    <div>
      <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
        {label}
      </div>
      <div className={`font-display text-[36px] font-bold leading-none tracking-[-0.03em] ${toneClass}`}>
        {value}
        {suffix && (
          <span className="ml-1 font-mono text-[14px] font-medium text-fg-muted">{suffix}</span>
        )}
      </div>
    </div>
  );
}

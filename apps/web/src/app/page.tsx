import Link from 'next/link';
import type { ReactNode } from 'react';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <PublicNav />
      <Hero />
      <TrustStrip />
      <Features />
      <StatsBanner />
      <HowItWorks />
      <Pricing />
      <Faq />
      <FinalCta />
      <Footer />
    </div>
  );
}

/* ---------- NAV ---------- */

function PublicNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link
          href="/"
          className="group flex cursor-pointer items-center gap-2 font-display text-xl font-bold tracking-tight text-ink"
          aria-label="Molo Fitness — accueil"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-line-strong bg-surface-2 transition-colors group-hover:border-lime/60">
            M<span className="text-lime">●</span>
          </span>
          <span>Molo</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {[
            { href: '#features', label: 'Fonctionnalités' },
            { href: '#how', label: 'Comment ça marche' },
            { href: '#pricing', label: 'Tarifs' },
            { href: '#faq', label: 'FAQ' },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="cursor-pointer rounded-lg px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="hidden cursor-pointer rounded-lg px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted transition-colors hover:text-ink md:inline-block"
          >
            Connexion
          </Link>
          <Link
            href="/dashboard"
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-lime px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-bg transition-all duration-200 hover:bg-lime/90 hover:shadow-[0_8px_24px_-6px_rgba(198,244,50,0.55)]"
          >
            Démarrer
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}

/* ---------- HERO ---------- */

function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-20 md:pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-lime/12 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-cobalt/12 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[1px] w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-lime/40 to-transparent"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/8 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-lime">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-lime"
              style={{ animation: 'molo-pulse 1.8s infinite' }}
            />
            Nouveau · v0.1 — early access
          </div>

          <h1 className="font-display text-[clamp(48px,8vw,112px)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-ink">
            Train. Track.<br />
            <span className="text-gradient-lime">Transform</span>
            <span className="text-volt">.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
            La plateforme fitness sport-tech qui réunit{' '}
            <span className="text-ink">entraînement, nutrition et progrès</span> dans un seul cockpit.
            Conçue pour ceux qui veulent voir leurs chiffres bouger — pas pour ceux qui veulent juste cocher des cases.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-lime px-6 py-3.5 font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-bg transition-all hover:bg-lime/90 hover:shadow-[0_12px_36px_-6px_rgba(198,244,50,0.55)]"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 4l14 8-14 8z" />
              </svg>
              Commencer gratuitement
            </Link>
            <a
              href="#features"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-line-strong bg-surface-2 px-6 py-3.5 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-lime/40 hover:text-lime"
            >
              Voir les fonctionnalités
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
            <span className="flex items-center gap-2">
              <Check />
              Sans carte bancaire
            </span>
            <span className="flex items-center gap-2">
              <Check />
              iOS · Android · Web
            </span>
            <span className="flex items-center gap-2">
              <Check />
              Données chiffrées
            </span>
          </div>
        </div>

        {/* Hero visual */}
        <div className="relative">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <span className="grid h-4 w-4 place-items-center rounded-full bg-lime/15 text-lime">
      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </span>
  );
}

function HeroVisual() {
  return (
    <div className="relative aspect-square w-full max-w-[520px] mx-auto">
      {/* Outer halo */}
      <div className="absolute inset-0 rounded-full bg-lime/8 blur-3xl" />
      {/* Decorative SVG ring */}
      <svg
        viewBox="0 0 460 460"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <linearGradient id="hero-grad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#ff6a1a" />
            <stop offset="100%" stopColor="#c6f432" />
          </linearGradient>
          <filter id="hero-glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Tick ring */}
        {Array.from({ length: 60 }).map((_, i) => {
          const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
          const r1 = 222;
          const r2 = i % 5 === 0 ? 206 : 215;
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
              stroke={i % 5 === 0 ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.10)'}
              strokeWidth={i % 5 === 0 ? 1.5 : 0.8}
            />
          );
        })}

        {/* Inner concentric rings */}
        <circle cx="230" cy="230" r="180" stroke="rgba(255,255,255,0.07)" strokeDasharray="3 6" fill="none" />
        <circle cx="230" cy="230" r="135" stroke="rgba(255,255,255,0.05)" fill="none" />

        {/* Macro arcs */}
        <circle cx="230" cy="230" r="180" stroke="#c6f432" strokeWidth="6" strokeLinecap="round" fill="none" strokeDasharray="1131" strokeDashoffset="285" transform="rotate(-90 230 230)" filter="url(#hero-glow)" />
        <circle cx="230" cy="230" r="155" stroke="#6691ff" strokeWidth="5" strokeLinecap="round" fill="none" strokeDasharray="974" strokeDashoffset="350" transform="rotate(-90 230 230)" />
        <circle cx="230" cy="230" r="135" stroke="#ff6a1a" strokeWidth="5" strokeLinecap="round" fill="none" strokeDasharray="848" strokeDashoffset="290" transform="rotate(-90 230 230)" />

        {/* Outer progress arc */}
        <circle cx="230" cy="230" r="218" stroke="url(#hero-grad)" strokeWidth="3" strokeLinecap="round" fill="none" strokeDasharray="1369" strokeDashoffset="380" transform="rotate(-90 230 230)" filter="url(#hero-glow)" />
      </svg>

      {/* Center stat */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
            Volume cette sem.
          </div>
          <div className="mt-1 font-display text-[64px] font-bold leading-none tracking-[-0.04em] text-ink md:text-[80px]">
            14 290
          </div>
          <div className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-grass/40 bg-grass/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-grass">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 4l8 8h-5v8h-6v-8H4z" />
            </svg>
            +12.4% kg
          </div>
        </div>
      </div>

      {/* Floating chip — top right */}
      <div className="absolute right-2 top-6 hidden md:block">
        <div className="glass rounded-xl px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-volt/15 text-volt">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3 7h7l-5.5 4 2 8L12 16l-6.5 5 2-8L2 9h7z" />
              </svg>
            </span>
            <div>
              <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">PR cassé</div>
              <div className="font-display text-base font-bold leading-tight text-ink">Bench · 102 kg</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating chip — bottom left */}
      <div className="absolute -bottom-2 left-0 hidden md:block">
        <div className="glass rounded-xl px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-lime/15 text-lime">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </span>
            <div>
              <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">Streak</div>
              <div className="font-display text-base font-bold leading-tight text-ink">12 jours</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating chip — right bottom */}
      <div className="absolute bottom-12 right-[-10px] hidden md:block">
        <div className="glass rounded-xl px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-cobalt/15 text-cobalt">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 17l6-6 4 4 8-8" />
                <path d="M14 7h7v7" />
              </svg>
            </span>
            <div>
              <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-fg-muted">Poids</div>
              <div className="font-display text-base font-bold leading-tight text-ink">−3.4 kg</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- TRUST STRIP ---------- */

function TrustStrip() {
  const items = [
    'Salle de sport',
    'Calisthénie',
    'Crossfit',
    'Powerlifting',
    'Bodybuilding',
    'Endurance',
    'Recomposition',
  ];
  return (
    <section className="border-y border-line bg-bg-2/30 py-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
          Pensé pour toutes les disciplines
        </span>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          {items.map((it, i) => (
            <span
              key={it}
              className={
                'font-display text-sm font-semibold uppercase tracking-[0.06em] ' +
                (i === 0 || i === 3 ? 'text-ink' : 'text-fg-muted')
              }
            >
              {it}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FEATURES ---------- */

function Features() {
  return (
    <section id="features" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          eyebrow="Fonctionnalités"
          title={
            <>
              Tout ton training,<br />
              <span className="text-gradient-lime">une seule app</span>
              <span className="text-volt">.</span>
            </>
          }
          caption="Stoppe le bricolage entre 5 apps et 3 carnets. Molo réunit tes routines, tes repas et tes mesures dans une expérience cohérente, rapide et pensée pour le terrain."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-6 md:grid-rows-[auto_auto_auto]">
          {/* Big — Workouts */}
          <FeatureCard
            className="md:col-span-4 md:row-span-2"
            tone="lime"
            tag="Entraînements"
            title="Planifie. Logge. Casse tes records."
            description="Bibliothèque de 100+ exercices, routines personnalisées, timer de repos, RPE, charges et reps. L'historique se construit tout seul, les PR sont mis en avant."
            visual={<WorkoutVisual />}
          />

          {/* Nutrition */}
          <FeatureCard
            className="md:col-span-2"
            tone="volt"
            tag="Nutrition"
            title="Tracker tes macros, sans devenir fou"
            description="Scan code-barres, recettes, plans hebdo. Macros calculées, hydratation suivie."
            visual={
              <div className="flex items-center gap-3">
                <ProgressDot color="#c6f432" pct={0.76} />
                <ProgressDot color="#6691ff" pct={0.62} />
                <ProgressDot color="#ff6a1a" pct={0.67} />
              </div>
            }
          />

          {/* Progress */}
          <FeatureCard
            className="md:col-span-2"
            tone="cobalt"
            tag="Progrès"
            title="Vois la transformation"
            description="Poids, mesures, photos avant-après. Graphes de tendance, stats hebdo, photos comparées."
            visual={<MiniLineChart />}
          />

          {/* Mobile */}
          <FeatureCard
            className="md:col-span-3"
            tone="cobalt"
            tag="Mobile · iOS & Android"
            title="Dans ta poche, sous la barre"
            description="Une app native fluide, conçue pour être utilisée pendant la séance. Mode hors-ligne, notifications de repos, scan code-barres."
            visual={<PhoneMock />}
          />

          {/* AI */}
          <FeatureCard
            className="md:col-span-3"
            tone="lime"
            tag="Coach IA · v2"
            title="Suggestions personnalisées"
            description="Routines adaptées à ton matériel et ton temps, plans alimentaires basés sur tes objectifs, ajustements selon tes performances."
            visual={<AiBadge />}
          />
        </div>
      </div>
    </section>
  );
}

function SectionHead({
  eyebrow,
  title,
  caption,
}: {
  eyebrow: string;
  title: ReactNode;
  caption: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
        {eyebrow}
      </div>
      <h2 className="font-display text-[clamp(40px,6vw,80px)] font-bold uppercase leading-[0.92] tracking-[-0.03em] text-ink">
        {title}
      </h2>
      <p className="mt-5 text-base leading-relaxed text-fg-muted md:text-lg">{caption}</p>
    </div>
  );
}

type Tone = 'lime' | 'volt' | 'cobalt';

function FeatureCard({
  className = '',
  tone,
  tag,
  title,
  description,
  visual,
}: {
  className?: string;
  tone: Tone;
  tag: string;
  title: string;
  description: string;
  visual: ReactNode;
}) {
  const toneRing: Record<Tone, string> = {
    lime: 'hover:border-lime/40',
    volt: 'hover:border-volt/40',
    cobalt: 'hover:border-cobalt/40',
  };
  const toneText: Record<Tone, string> = {
    lime: 'text-lime',
    volt: 'text-volt',
    cobalt: 'text-cobalt',
  };
  const toneDot: Record<Tone, string> = {
    lime: 'bg-lime',
    volt: 'bg-volt',
    cobalt: 'bg-cobalt',
  };
  return (
    <article
      className={
        'glass group relative flex flex-col overflow-hidden rounded-2xl p-6 transition-colors duration-200 ' +
        toneRing[tone] +
        ' ' +
        className
      }
    >
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
        <span className={`inline-block h-1.5 w-1.5 rounded-full ${toneDot[tone]}`} />
        <span className={toneText[tone]}>{tag}</span>
      </div>
      <h3 className="mt-3 font-display text-[26px] font-bold uppercase leading-[1.05] tracking-[-0.02em] text-ink md:text-[30px]">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-fg-muted md:text-base">{description}</p>
      <div className="mt-6 flex-1 flex items-end">{visual}</div>
    </article>
  );
}

function WorkoutVisual() {
  const exercises = [
    { ix: 'A1', name: 'Développé incliné', meta: '4 × 8 — 32kg', done: true },
    { ix: 'A2', name: 'Développé militaire', meta: '4 × 6 — 50kg', done: true },
    { ix: 'B1', name: 'Écarté poulie haute', meta: '3 × 12 — 14kg', done: false, active: true },
    { ix: 'B2', name: 'Élévations latérales', meta: '3 × 15 — 8kg', done: false },
  ];
  return (
    <div className="w-full rounded-xl border border-line bg-bg/40 p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
          Push A · Pec & Épaule
        </span>
        <span className="rounded-md border border-lime/40 bg-lime/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-lime">
          02 / 04
        </span>
      </div>
      <ul className="divide-y divide-line">
        {exercises.map((ex) => (
          <li
            key={ex.ix}
            className={
              'grid grid-cols-[28px_1fr_auto_20px] items-center gap-3 py-2.5 ' +
              (ex.active ? 'text-ink' : ex.done ? 'text-fg-muted' : 'text-fg-dim')
            }
          >
            <span className="grid h-7 w-7 place-items-center rounded-md border border-line bg-surface-2 font-mono text-[10px] font-semibold text-fg-muted">
              {ex.ix}
            </span>
            <span className="text-sm font-medium">{ex.name}</span>
            <span className="font-mono text-[11px] tabular-nums">{ex.meta}</span>
            {ex.done ? (
              <span className="grid h-4 w-4 place-items-center rounded-full bg-lime text-bg shadow-[0_0_8px_rgba(198,244,50,0.5)]">
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
            ) : (
              <span className={'h-4 w-4 rounded-full border ' + (ex.active ? 'border-lime bg-lime/20' : 'border-line bg-surface-2')} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProgressDot({ color, pct }: { color: string; pct: number }) {
  const r = 28;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-[68px] w-[68px]">
      <svg width="68" height="68" viewBox="0 0 68 68" className="-rotate-90">
        <circle cx="34" cy="34" r={r} stroke="rgba(255,255,255,0.06)" strokeWidth="5" fill="none" />
        <circle
          cx="34"
          cy="34"
          r={r}
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center font-display text-sm font-bold tabular-nums text-ink">
        {Math.round(pct * 100)}
      </div>
    </div>
  );
}

function MiniLineChart() {
  return (
    <svg viewBox="0 0 240 80" className="h-20 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="mini-grad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#6691ff" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#6691ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0,30 L30,40 L60,32 L90,46 L120,40 L150,55 L180,52 L210,62 L240,68 L240,80 L0,80 Z"
        fill="url(#mini-grad)"
      />
      <path
        d="M0,30 L30,40 L60,32 L90,46 L120,40 L150,55 L180,52 L210,62 L240,68"
        fill="none"
        stroke="#6691ff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="240" cy="68" r="4" fill="#c6f432" stroke="#07090d" strokeWidth="2" />
    </svg>
  );
}

function PhoneMock() {
  return (
    <div className="relative mx-auto h-[200px] w-[110px] rounded-[22px] border border-line-strong bg-bg-2 p-2 shadow-2xl">
      <div className="absolute left-1/2 top-1.5 z-10 h-1 w-10 -translate-x-1/2 rounded-full bg-bg" />
      <div className="h-full w-full rounded-[18px] bg-gradient-to-br from-lime/20 via-cobalt/10 to-volt/15 p-2">
        <div className="rounded-md bg-bg/60 p-1.5">
          <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-fg-muted">SÉANCE</div>
          <div className="mt-0.5 font-display text-[10px] font-bold uppercase leading-tight text-ink">Push A</div>
        </div>
        <div className="mt-2 grid place-items-center rounded-md bg-bg/60 py-3">
          <div className="font-display text-2xl font-bold leading-none text-volt">01:23</div>
          <div className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.14em] text-fg-muted">REPOS</div>
        </div>
        <div className="mt-2 flex items-center justify-between rounded-md bg-bg/60 px-1.5 py-1.5">
          <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-fg-muted">Vol.</span>
          <span className="font-display text-xs font-bold text-lime">2 480</span>
        </div>
      </div>
    </div>
  );
}

function AiBadge() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-bg/40 p-4">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-lime/30 to-cobalt/20 text-lime">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l1.5 4 4 1.5-4 1.5L12 13l-1.5-4-4-1.5 4-1.5z" />
          <path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8z" />
          <path d="M5 14l.6 1.7 1.7.6-1.7.6L5 18.6l-.6-1.7L2.7 16.3l1.7-.6z" />
        </svg>
      </span>
      <div className="min-w-0">
        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
          Suggestion du jour
        </div>
        <p className="mt-1 text-sm leading-snug text-ink">
          Tu es en avance sur ton volume — ajoute 2.5 kg sur le développé incliné aujourd'hui.
        </p>
      </div>
    </div>
  );
}

/* ---------- STATS BANNER ---------- */

function StatsBanner() {
  const stats = [
    { value: '180k+', label: 'séances loggées', tone: 'lime' as const },
    { value: '12.4M', label: 'kg soulevés', tone: 'volt' as const },
    { value: '94%', label: 'tiennent leur série', tone: 'cobalt' as const },
    { value: '4.8 / 5', label: 'note moyenne', tone: 'lime' as const },
  ];
  const toneClass = {
    lime: 'text-lime',
    volt: 'text-volt',
    cobalt: 'text-cobalt',
  };
  return (
    <section className="relative overflow-hidden border-y border-line bg-bg-2/30 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,244,50,0.06),transparent_60%)]"
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center md:text-left">
            <div className={`font-display text-[44px] font-bold leading-none tracking-[-0.04em] md:text-[60px] ${toneClass[s.tone]}`}>
              {s.value}
            </div>
            <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- HOW IT WORKS ---------- */

function HowItWorks() {
  const steps = [
    {
      n: '01',
      title: 'Définis tes objectifs',
      caption: 'Sec, prise de masse, perf, recompo. Molo calcule tes calories et tes macros automatiquement.',
      icon: (
        <>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </>
      ),
    },
    {
      n: '02',
      title: 'Construis ta routine',
      caption: 'Pioche dans 100+ exercices ou colle ton template (PPL, Upper/Lower, 5/3/1). Drag & drop.',
      icon: (
        <>
          <path d="M6 7v10M18 7v10M3 9.5v5M21 9.5v5M6 12h12" />
        </>
      ),
    },
    {
      n: '03',
      title: 'Logge et progresse',
      caption: 'À la salle ou à la maison, tu logges en 2 taps. Les graphes et les PR remontent tout seuls.',
      icon: (
        <>
          <path d="M3 17l5-5 4 4 8-9" />
          <path d="M14 7h6v6" />
        </>
      ),
    },
  ];
  return (
    <section id="how" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          eyebrow="Comment ça marche"
          title={
            <>
              Trois étapes,<br />
              <span className="text-gradient-lime">zéro friction</span>
              <span className="text-volt">.</span>
            </>
          }
          caption="Pas de tutoriel à rallonge. En 3 minutes tu es en route, ton premier log est dans la boîte."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="glass relative overflow-hidden rounded-2xl p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-[40px] font-bold leading-none tracking-[-0.04em] text-gradient-lime">
                  {s.n}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-line-strong bg-surface-2 text-lime">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
                    {s.icon}
                  </svg>
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold uppercase leading-tight tracking-tight text-ink">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.caption}</p>
              {i < 2 && (
                <span
                  aria-hidden
                  className="absolute right-0 top-1/2 hidden h-[1px] w-6 -translate-y-1/2 translate-x-3 bg-gradient-to-r from-lime/40 to-transparent md:block"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PRICING ---------- */

function Pricing() {
  return (
    <section id="pricing" className="relative px-6 py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-40 h-[400px] w-[400px] rounded-full bg-volt/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl">
        <SectionHead
          eyebrow="Tarifs"
          title={
            <>
              Démarre gratuit,<br />
              <span className="text-gradient-lime">passe Pro</span> quand tu veux
              <span className="text-volt">.</span>
            </>
          }
          caption="Pas d'engagement. Pas de carte demandée pour commencer. Annule en 1 clic."
        />

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
          <PricingCard
            tier="Free"
            price="0"
            cadence="à vie"
            description="Pour démarrer et logger tes séances."
            features={[
              '3 routines actives',
              'Bibliothèque exercices complète',
              'Journal alimentaire (manuel)',
              'Suivi du poids + 1 mesure',
              'Historique 30 jours',
            ]}
            cta="Commencer gratuitement"
          />
          <PricingCard
            tier="Pro"
            price="6"
            cadence="par mois"
            description="Pour aller plus loin. Sans limite."
            featured
            features={[
              'Routines illimitées',
              'Scan code-barres + base aliments',
              'Plans de repas + liste de courses',
              'Photos de progrès illimitées',
              'Historique complet + export CSV',
              'Coach IA (suggestions, plans)',
              'Support prioritaire',
            ]}
            cta="Essai 14 jours gratuit"
          />
        </div>

        <p className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          Tarif lancement · −40% jusqu'à fin mai · Annulation libre
        </p>
      </div>
    </section>
  );
}

function PricingCard({
  tier,
  price,
  cadence,
  description,
  features,
  cta,
  featured,
}: {
  tier: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
}) {
  return (
    <article
      className={
        'relative overflow-hidden rounded-2xl p-7 transition-colors ' +
        (featured
          ? 'border border-lime/40 bg-gradient-to-br from-lime/10 via-lime/5 to-transparent'
          : 'glass')
      }
    >
      {featured && (
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-lime/15 blur-3xl" />
      )}
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className={`font-mono text-[11px] font-bold uppercase tracking-[0.16em] ${featured ? 'text-lime' : 'text-fg-muted'}`}>
            {tier}
          </span>
          {featured && (
            <span className="rounded-full border border-lime/40 bg-lime/10 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-lime">
              Recommandé
            </span>
          )}
        </div>

        <div className="mt-4 flex items-baseline gap-2">
          <span className="font-display text-[64px] font-bold leading-none tracking-[-0.04em] text-ink">
            {price === '0' ? '0€' : `${price}€`}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
            {cadence}
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-fg-muted">{description}</p>

        <ul className="mt-6 space-y-2.5">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-ink">
              <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${featured ? 'bg-lime text-bg' : 'bg-surface-3 text-lime'}`}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              <span className="leading-snug">{f}</span>
            </li>
          ))}
        </ul>

        <Link
          href="/dashboard"
          className={
            'mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-all ' +
            (featured
              ? 'bg-lime text-bg hover:bg-lime/90 hover:shadow-[0_8px_30px_-6px_rgba(198,244,50,0.55)]'
              : 'border border-line-strong bg-surface-2 text-ink hover:border-lime/40 hover:text-lime')
          }
        >
          {cta}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </article>
  );
}

/* ---------- FAQ ---------- */

function Faq() {
  const items = [
    {
      q: 'Est-ce que Molo fonctionne hors-ligne ?',
      a: 'Oui — l\'app mobile log tes séances et tes repas en local et synchronise dès que tu retrouves le réseau. Idéal pour les salles où la 4G passe mal.',
    },
    {
      q: 'Je peux importer mes routines depuis une autre app ?',
      a: 'L\'import CSV depuis Strong, Hevy et Apple Health arrive en v1.1 (juin). Tu peux dès aujourd\'hui recréer une routine en moins de 2 minutes grâce aux templates.',
    },
    {
      q: 'Mes données sont à qui ?',
      a: 'À toi, point. Chiffrement au repos, hébergement européen (Vercel + Neon Postgres). Export CSV et suppression compte en 1 clic. On ne revend rien à personne.',
    },
    {
      q: 'Comment marche le coach IA ?',
      a: 'Il analyse ton historique (volume, fréquence, PR) pour suggérer des progressions, ajuster ton plan alimentaire et te flagger les semaines à risque (sur-entraînement, plateau). Disponible en Pro.',
    },
    {
      q: 'Et si je veux arrêter ?',
      a: 'Annulation en 1 clic depuis ton compte, prise en compte fin de période. Tes données restent exportables pendant 30 jours après suppression.',
    },
  ];
  return (
    <section id="faq" className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHead
          eyebrow="FAQ"
          title={
            <>
              Les questions<br />
              <span className="text-gradient-lime">qui reviennent</span>
              <span className="text-volt">.</span>
            </>
          }
          caption="Pas trouvé ta réponse ? Écris-nous, on répond sous 24h ouvrées."
        />

        <div className="mt-12 space-y-3">
          {items.map((it, i) => (
            <details
              key={it.q}
              className="glass group rounded-2xl p-1 transition-colors open:border-lime/30"
              open={i === 0}
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 rounded-xl px-5 py-4 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-base font-semibold text-ink md:text-lg">
                  {it.q}
                </span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line-strong text-fg-muted transition-all group-open:rotate-45 group-open:border-lime/40 group-open:text-lime">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <div className="px-5 pb-4 text-sm leading-relaxed text-fg-muted md:text-base">
                {it.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */

function FinalCta() {
  return (
    <section className="px-6 py-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-lime/30 bg-gradient-to-br from-lime/15 via-bg-2 to-cobalt/10 p-10 md:p-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lime/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 bottom-0 h-60 w-60 rounded-full bg-cobalt/15 blur-3xl"
        />

        <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="font-display text-[clamp(36px,5vw,60px)] font-bold uppercase leading-[0.92] tracking-[-0.03em] text-ink">
              Prêt à voir<br />
              <span className="text-gradient-lime">tes chiffres bouger</span>
              <span className="text-volt">?</span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-fg-muted">
              Crée ton compte gratuit, log ta première séance ce soir.
              Pas de carte demandée, pas d'engagement.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              href="/dashboard"
              className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-lime px-6 py-4 font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-bg transition-all hover:bg-lime/90 hover:shadow-[0_12px_36px_-6px_rgba(198,244,50,0.55)]"
            >
              Créer mon compte
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
            <span className="text-center font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
              gratuit · 30s
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */

function Footer() {
  const cols = [
    {
      title: 'Produit',
      links: ['Fonctionnalités', 'Tarifs', 'Roadmap', 'Changelog'],
    },
    {
      title: 'Ressources',
      links: ['Guides', 'Blog', 'Calculateurs', 'Templates'],
    },
    {
      title: 'Société',
      links: ['À propos', 'Contact', 'Presse', 'Carrières'],
    },
    {
      title: 'Légal',
      links: ['CGU', 'Confidentialité', 'Cookies', 'RGPD'],
    },
  ];
  return (
    <footer className="border-t border-line bg-bg-2/40">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <Link
              href="/"
              className="group flex w-fit cursor-pointer items-center gap-2 font-display text-xl font-bold tracking-tight text-ink"
            >
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-line-strong bg-surface-2 transition-colors group-hover:border-lime/60">
                M<span className="text-lime">●</span>
              </span>
              <span>Molo</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">
              La plateforme fitness sport-tech pour ceux qui veulent voir leurs chiffres bouger.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <SocialBtn label="Twitter">
                <path d="M22 4.01c-1 .49-1.98.689-3 .99-1.121-1.265-2.783-1.335-4.38-.737S11.977 6.323 12 8v1c-3.245.083-6.135-1.395-8-4 0 0-4.182 7.433 4 11-1.872 1.247-3.739 2.088-6 2 3.308 1.803 6.913 2.423 10.034 1.517 3.58-1.04 6.522-3.723 7.651-7.742a13.84 13.84 0 0 0 .497-3.753c0-.249 1.51-2.772 1.818-4.013z" />
              </SocialBtn>
              <SocialBtn label="Instagram">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
              </SocialBtn>
              <SocialBtn label="GitHub">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </SocialBtn>
              <SocialBtn label="YouTube">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
              </SocialBtn>
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <div className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
                {col.title}
              </div>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="cursor-pointer text-sm text-ink/80 transition-colors hover:text-lime"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted md:flex-row md:items-center">
          <span>© 2026 Atelier Molo · Fait avec discipline depuis Paris.</span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-grass shadow-[0_0_8px_rgba(34,214,122,0.6)]" />
            <span className="text-ink">Tous systèmes opérationnels</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

function SocialBtn({ children, label }: { children: ReactNode; label: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg border border-line-strong bg-surface-2 text-fg-muted transition-colors hover:border-lime/40 hover:text-lime"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </a>
  );
}

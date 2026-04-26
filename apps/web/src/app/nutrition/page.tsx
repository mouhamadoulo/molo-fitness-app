import { AppShell, StatusBar, TopBar } from '@/components/app-shell';
import {
  BreakfastIllustration,
  DinnerEmptyIllustration,
  LunchIllustration,
  SnackIllustration,
} from '@/components/meal-illustrations';
import type { ReactNode } from 'react';

type Food = { nm: string; qt: string; kc: string };

type Meal = {
  ttl: string;
  hr: string;
  title: string;
  count: number;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  foods: Food[];
  illu: ReactNode;
  tone: 'volt' | 'cobalt' | 'lime';
};

const meals: Meal[] = [
  {
    ttl: 'PDJ',
    hr: '07:30',
    title: 'Petit-déjeuner',
    count: 3,
    kcal: 525,
    protein: 32,
    carbs: 54,
    fat: 14,
    foods: [
      { nm: "Flocons d'avoine", qt: '80g', kc: '312 kcal' },
      { nm: 'Whey vanille', qt: '30g', kc: '118 kcal' },
      { nm: 'Banane', qt: '1 pièce', kc: '95 kcal' },
    ],
    illu: <BreakfastIllustration className="w-full max-w-[100px]" />,
    tone: 'volt',
  },
  {
    ttl: 'DEJ',
    hr: '12:45',
    title: 'Déjeuner',
    count: 4,
    kcal: 696,
    protein: 58,
    carbs: 72,
    fat: 22,
    foods: [
      { nm: 'Riz basmati', qt: '150g cuit', kc: '195 kcal' },
      { nm: 'Poulet grillé', qt: '180g', kc: '298 kcal' },
      { nm: 'Brocolis vapeur', qt: '200g', kc: '68 kcal' },
      { nm: "Huile d'olive", qt: '15ml', kc: '135 kcal' },
    ],
    illu: <LunchIllustration className="w-full max-w-[100px]" />,
    tone: 'cobalt',
  },
  {
    ttl: 'GOÛ',
    hr: '16:15',
    title: 'Goûter',
    count: 2,
    kcal: 325,
    protein: 22,
    carbs: 28,
    fat: 12,
    foods: [
      { nm: 'Skyr nature', qt: '200g', kc: '130 kcal' },
      { nm: 'Amandes', qt: '30g', kc: '195 kcal' },
    ],
    illu: <SnackIllustration className="w-full max-w-[100px]" />,
    tone: 'lime',
  },
];

const weekly = [
  { h: 80, type: 'full' },
  { h: 65, type: 'full' },
  { h: 95, type: 'over' },
  { h: 78, type: 'full' },
  { h: 72, type: 'full' },
  { h: 48, type: 'today' },
  { h: 5, type: 'empty' },
] as const;

const toneTile: Record<Meal['tone'], string> = {
  volt: 'bg-volt-soft border-volt/30',
  cobalt: 'bg-cobalt-soft border-cobalt/30',
  lime: 'bg-lime-soft border-lime/30',
};

const toneText: Record<Meal['tone'], string> = {
  volt: 'text-volt',
  cobalt: 'text-cobalt',
  lime: 'text-lime',
};

export default function NutritionPage() {
  return (
    <AppShell active="/nutrition">
      <TopBar
        active="nut"
        meta={
          <>
            <span className="hidden md:inline">Mardi · 26 avril</span>
            <span className="hidden md:inline">Cycle sec</span>
            <span>26.04.26 / 18:42</span>
          </>
        }
      />

      {/* Hero */}
      <section className="relative overflow-hidden px-8 pb-8 pt-12">
        <div className="grid grid-cols-[1fr_auto] items-end gap-10">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
              <span className="text-ink">Mardi · 26 avril</span>
              <span className="rounded-full border border-volt/40 bg-volt/10 px-2.5 py-1 text-[10px] font-semibold text-volt">
                Déficit −400 kcal
              </span>
              <span className="rounded-full border border-lime/40 bg-lime/10 px-2.5 py-1 text-[10px] font-semibold text-lime">
                Cycle sec
              </span>
            </div>
            <h1 className="font-display text-[clamp(56px,9vw,140px)] font-bold uppercase leading-[0.86] tracking-[-0.04em] text-ink">
              Journal <span className="text-gradient-lime">aliment.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted">
              Trois repas validés, dîner à planifier. Tu as encore{' '}
              <span className="font-semibold text-volt">580 kcal</span> et{' '}
              <span className="font-semibold text-lime">68 g de protéines</span> à placer.
            </p>
          </div>
          <div className="hidden md:block">
            <div className="glass rounded-2xl px-6 py-5 text-right">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                Bilan jour
              </div>
              <div className="mt-2 font-display text-[56px] font-bold leading-none tracking-[-0.03em] tabular-nums text-ink">
                <span className="text-volt">−580</span>
                <span className="ml-1 align-top font-mono text-base font-semibold text-volt">kcal</span>
              </div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-muted">
                à consommer
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="grid grid-cols-1 gap-5 px-8 pb-10 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-4">
          {meals.map((meal) => (
            <MealCard key={meal.ttl} meal={meal} />
          ))}
          <EmptyMealCard />
        </div>

        <aside className="flex flex-col gap-4">
          {/* Target card */}
          <div className="relative overflow-hidden rounded-2xl border border-lime/30 bg-gradient-to-br from-lime/15 via-lime/5 to-transparent p-6">
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-lime/15 blur-3xl" />
            <div
              aria-hidden
              className="pointer-events-none absolute right-[-14px] top-2 font-display text-[110px] font-bold leading-none tracking-[-0.05em] text-lime/[0.08]"
            >
              KCAL
            </div>
            <div className="relative">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                Objectif calorique
              </span>
              <div className="mt-2 font-display text-[80px] font-bold leading-[0.86] tracking-[-0.04em]">
                1<span className="text-gradient-lime">820</span>
                <span className="ml-2 align-top font-mono text-sm font-semibold text-fg-muted">kcal</span>
              </div>
              <div className="mt-1 font-mono text-[10px] tracking-[0.1em] text-fg-muted">
                sur 2 400 kcal · objectif sec
              </div>
              <div className="relative mt-4 h-1.5 overflow-hidden rounded-full bg-surface-2">
                <i
                  className="absolute inset-y-0 left-0 block rounded-full"
                  style={{
                    width: '76%',
                    background: 'linear-gradient(90deg, #c6f432cc, #c6f432)',
                    boxShadow: '0 0 12px rgba(198,244,50,0.6)',
                  }}
                />
              </div>
              <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-fg-muted">
                <span>
                  <span className="font-semibold text-ink">76%</span> consommé
                </span>
                <span>
                  reste <span className="font-semibold text-lime">580</span>
                </span>
              </div>
            </div>
          </div>

          {/* Hydration */}
          <div className="glass rounded-2xl p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
                Hydratation
              </span>
              <span className="font-display text-[22px] font-bold leading-none tracking-tight text-ink">
                <span className="text-cobalt">5</span>
                <span className="font-mono text-sm font-medium text-fg-muted"> / 8</span>
              </span>
            </div>
            <div className="grid grid-cols-8 gap-1.5">
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className={
                    'rounded-md border ' +
                    (i < 5
                      ? 'border-cobalt/60 shadow-[0_0_10px_rgba(102,145,255,0.35)]'
                      : 'border-line')
                  }
                  style={{
                    aspectRatio: '0.6',
                    background:
                      i < 5
                        ? 'linear-gradient(to top, #6691ff 0%, #6691ff 78%, transparent 78%)'
                        : 'transparent',
                  }}
                />
              ))}
            </div>
            <div className="mt-3 font-mono text-[10px] tracking-[0.08em] text-fg-muted">
              <span className="text-ink">1.25 L</span> sur 2 L · alerte 19:30
            </div>
          </div>

          {/* Weekly */}
          <div className="glass rounded-2xl p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
                Sem 17 · objectifs
              </span>
              <span className="font-display text-[22px] font-bold leading-none tracking-tight">
                <span className="text-lime">5</span>
                <span className="font-mono text-sm font-medium text-fg-muted"> / 7</span>
              </span>
            </div>
            <div className="mt-1 grid h-[92px] grid-cols-7 items-end gap-1.5">
              {weekly.map((d, i) => (
                <span
                  key={i}
                  className={
                    'rounded-md ' +
                    (d.type === 'full'
                      ? 'bg-lime/85 shadow-[0_0_8px_rgba(198,244,50,0.4)]'
                      : d.type === 'over'
                        ? 'bg-cobalt shadow-[0_0_8px_rgba(102,145,255,0.4)]'
                        : d.type === 'today'
                          ? 'border border-dashed border-volt bg-volt/20'
                          : 'bg-surface-2 ring-1 ring-line')
                  }
                  style={{ height: `${d.h}%`, minHeight: '4px' }}
                />
              ))}
            </div>
            <div className="mt-3 grid grid-cols-7 gap-1.5 text-center font-mono text-[10px] font-semibold tracking-[0.08em] text-fg-dim">
              <span>L</span>
              <span>M</span>
              <span>M</span>
              <span>J</span>
              <span>V</span>
              <span className="text-volt">S</span>
              <span>D</span>
            </div>
            <div className="mt-3 font-mono text-[10px] tracking-[0.08em] text-fg-muted">
              Moy. <span className="text-ink">1 940 kcal</span> · 5/7 j tenus
            </div>
          </div>
        </aside>
      </div>

      <StatusBar />
    </AppShell>
  );
}

function MealCard({ meal }: { meal: Meal }) {
  return (
    <article className="glass overflow-hidden rounded-2xl">
      <div className="grid grid-cols-[140px_1fr]">
        <div className={'relative flex flex-col justify-between border-r border-line ' + toneTile[meal.tone]}>
          <div className="grid flex-1 place-items-center p-4">{meal.illu}</div>
          <div className="flex items-center justify-between border-t border-line bg-bg/60 px-3 py-2 backdrop-blur-md">
            <span className={`font-display text-base font-bold tracking-tight ${toneText[meal.tone]}`}>
              {meal.ttl}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-muted">
              {meal.hr}
            </span>
          </div>
        </div>
        <div className="px-6 py-5">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
              {meal.title} · {meal.count} aliments
            </span>
            <span className="font-mono text-[11px] tracking-[0.04em] text-fg-muted">
              <span className="text-base font-bold text-ink">{meal.kcal}</span> kcal
              <span className="ml-2 text-fg-dim">
                P {meal.protein} · G {meal.carbs} · L {meal.fat}
              </span>
            </span>
          </div>
          <ul>
            {meal.foods.map((f, i) => (
              <li
                key={f.nm}
                className={
                  'grid grid-cols-[1fr_auto_auto] items-baseline gap-4 py-2.5 text-sm ' +
                  (i === 0 ? '' : 'border-t border-dashed border-line')
                }
              >
                <span className="font-medium text-ink">{f.nm}</span>
                <span className="font-mono text-[11px] text-fg-muted">{f.qt}</span>
                <span className="font-mono text-[11px] font-semibold tabular-nums text-lime">
                  {f.kc}
                </span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="mt-4 w-full cursor-pointer rounded-lg border border-dashed border-line-strong bg-transparent px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-fg-muted transition-colors hover:border-lime/60 hover:bg-lime/5 hover:text-lime"
          >
            + Ajouter un aliment
          </button>
        </div>
      </div>
    </article>
  );
}

function EmptyMealCard() {
  return (
    <article className="overflow-hidden rounded-2xl border border-dashed border-line-strong bg-surface/40">
      <div className="grid grid-cols-[140px_1fr]">
        <div className="relative flex flex-col justify-between border-r border-dashed border-line">
          <div className="grid flex-1 place-items-center p-4 opacity-50">
            <DinnerEmptyIllustration className="w-full max-w-[100px]" />
          </div>
          <div className="flex items-center justify-between border-t border-dashed border-line bg-bg/40 px-3 py-2">
            <span className="font-display text-base font-bold tracking-tight text-fg-muted">DIN</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-dim">
              20:00
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 px-6 py-5">
          <p className="text-[15px] leading-snug text-fg-muted">
            À planifier — il te reste{' '}
            <span className="font-display text-lg font-bold text-volt">580 kcal</span> et{' '}
            <span className="font-display text-lg font-bold text-lime">68g</span> de protéines.
          </p>
          <button
            type="button"
            className="shrink-0 cursor-pointer rounded-xl bg-lime px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-bg transition-all hover:bg-lime/90 hover:shadow-[0_8px_24px_-6px_rgba(198,244,50,0.55)]"
          >
            Planifier
          </button>
        </div>
      </div>
    </article>
  );
}

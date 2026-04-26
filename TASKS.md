# Molo Fitness — Roadmap & Suivi des tâches

> Micro-SaaS fitness : web + mobile cross-platform pour planifier ses entraînements, ses repas et suivre ses progrès.

**Légende** : `[ ]` à faire · `[~]` en cours · `[x]` terminé · `[>]` reporté

---

## 0. Stack & Décisions d'architecture

- **Monorepo** : Turborepo + pnpm workspaces
- **Web** : Next.js 16 (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- **Mobile** : Expo (React Native) — iOS + Android via une seule base de code
- **API** : Next.js Route Handlers + Server Actions (consommée par le mobile)
- **Base de données** : Postgres (Neon via Vercel Marketplace) + Drizzle ORM
- **Auth** : Clerk (web + mobile)
- **State / data fetching** : TanStack Query + Zustand
- **Forms & validation** : react-hook-form + Zod
- **Charts** : Recharts (web) / Victory Native (mobile)
- **Tests** : Vitest + Playwright (web), Jest + Detox (mobile)
- **CI/CD** : GitHub Actions → Vercel (web) + EAS (mobile)

```
molo-fitness-app/
├── apps/
│   ├── web/              # Next.js
│   └── mobile/           # Expo
├── packages/
│   ├── ui/               # composants shadcn partagés (web)
│   ├── database/         # schéma Drizzle + migrations
│   ├── api/              # contrats API + clients typés
│   └── config/           # eslint, tsconfig, tailwind preset
└── TASKS.md
```

---

## 1. Setup & Fondations

- [x] **1.1** Initialiser le monorepo Turborepo + pnpm
- [~] **1.2** Configurer ESLint, Prettier, TypeScript strict, Husky + lint-staged _(Prettier + ESLint Next ✓ ; Husky + lint-staged à faire)_
- [x] **1.3** Scaffolder `apps/web` (Next.js 16 + Tailwind v4) — _shadcn à ajouter au besoin_
- [ ] **1.4** Scaffolder `apps/mobile` (Expo + Expo Router + NativeWind)
- [ ] **1.5** Créer `packages/ui` avec design tokens partagés
- [x] **1.6** Créer `packages/database` (Drizzle + schéma initial) — _users + profiles, exercises + routines + sessions + sets, foods + recipes + meals + targets + water, weight + measurements + photos. Client drizzle singleton, exports typés. Bloqué par 1.8 (provisionner Neon) avant `db:push`._
- [ ] **1.7** Créer `packages/api` (clients typés + zod schemas partagés)
- [ ] **1.8** Provisionner Neon Postgres via Vercel Marketplace
- [ ] **1.9** Configurer Clerk (web + mobile)
- [ ] **1.10** Configurer les variables d'env (`vercel env`, `.env.local`, EAS secrets)

---

## 2. Design system & UI Foundation

- [x] **2.1** Définir la direction artistique (palette, typographie, voix) — _« Volt Athletics » : charcoal + lime electric + volt orange + cobalt ; Space Grotesk / Inter / JetBrains Mono — sport-tech dark-first_
- [x] **2.2** Créer les design tokens (Tailwind theme + CSS vars) — _`apps/web/src/app/globals.css`_
- [ ] **2.3** Composants de base : Button, Input, Card, Badge, Tabs, Dialog, Sheet
- [ ] **2.4** Composants fitness : MetricCard, ProgressRing, ExerciseRow, MealCard, StreakBadge _(actuellement inline dans les pages — à extraire)_
- [~] **2.5** Layout app shell : Sidebar + TopBar (web ✓ refondu en glass dark) — _mobile à faire_
- [x] **2.6** Mode sombre + thème — _direction passée en dark-first le 2026-04-26 ; mode clair = phase 2_
- [x] **2.7** Page d'accueil (landing) marketing — _`/` = landing publique ; ancien dashboard déplacé sous `/dashboard`. Sections : nav, hero (visuel circulaire animé), trust strip, bento features, stats banner, how-it-works, pricing (Free/Pro), FAQ, final CTA, footer_
- [ ] **2.8** Storybook pour catalogue des composants

---

## 3. Authentification & Onboarding

- [ ] **3.1** Pages sign-in / sign-up (web) via Clerk
- [ ] **3.2** Écrans sign-in / sign-up (mobile) via Clerk Expo
- [ ] **3.3** Middleware de protection des routes (web)
- [ ] **3.4** Onboarding multi-étapes : objectifs, taille, poids, niveau, préférences
- [ ] **3.5** Persistance du profil utilisateur en DB
- [ ] **3.6** Page profil (édition + photo)

---

## 4. Module Entraînements

- [x] **4.1** Schéma DB : exercises, muscle_groups, routines, routine_exercises, workout_sessions, set_logs — _`packages/database/src/schema/workouts.ts`_
- [ ] **4.2** Seed d'une bibliothèque d'exercices (>100, avec muscles + équipement)
- [ ] **4.3** API : CRUD exercises, routines, sessions
- [ ] **4.4** Écran « Bibliothèque d'exercices » avec filtres (muscle, équipement, niveau)
- [ ] **4.5** Écran « Mes routines » + création/édition de routine
- [ ] **4.6** Planificateur hebdomadaire (drag & drop sur le web)
- [ ] **4.7** Mode « Séance en cours » : timer repos, log de séries (poids/reps/RPE)
- [ ] **4.8** Historique des séances + records personnels (PR)
- [ ] **4.9** Templates de programmes (PPL, Upper/Lower, Full Body, 5/3/1)

---

## 5. Module Nutrition & Repas

- [x] **5.1** Schéma DB : foods, recipes, recipe_items, meal_entries, daily_targets, water_logs — _`packages/database/src/schema/nutrition.ts` (meal_plans reportés en v1.1)_
- [ ] **5.2** Intégrer une base d'aliments (OpenFoodFacts ou seed manuel) + recherche
- [ ] **5.3** API : CRUD foods, recipes, meal entries
- [ ] **5.4** Calcul des objectifs caloriques (Mifflin-St Jeor) selon profil + objectif
- [ ] **5.5** Écran « Journal alimentaire » : ajout rapide par repas
- [ ] **5.6** Scanner code-barres (mobile, Expo Camera)
- [ ] **5.7** Création de recettes + macros calculées automatiquement
- [ ] **5.8** Planificateur de repas hebdomadaire
- [ ] **5.9** Liste de courses générée à partir du plan
- [ ] **5.10** Tracker hydratation (verres d'eau)

---

## 6. Suivi des progrès

- [x] **6.1** Schéma DB : body_measurements, weight_logs, progress_photos — _`packages/database/src/schema/progress.ts`_
- [ ] **6.2** API : CRUD mesures, poids, photos
- [ ] **6.3** Écran « Poids » avec graphique d'évolution (ligne + tendance)
- [ ] **6.4** Mesures corporelles (tour de taille, biceps, etc.)
- [ ] **6.5** Photos de progrès (upload Vercel Blob, comparaison side-by-side)
- [ ] **6.6** Stats d'entraînement : volume hebdo, fréquence, PR
- [ ] **6.7** Stats nutrition : moyenne kcal/macros sur 7/30 jours
- [ ] **6.8** Système de streak (jours consécutifs d'activité)

---

## 7. Dashboard & Vue d'ensemble

- [ ] **7.1** Dashboard web : entraînement du jour, repas du jour, poids, streak, vol. hebdo
- [ ] **7.2** Dashboard mobile (résumé) + accès rapides
- [ ] **7.3** Notifications push (Expo Notifications) : rappel séance, rappel repas
- [ ] **7.4** Widget « Hebdo » : objectifs vs réalisé

---

## 8. Fonctionnalités avancées (v2)

- [ ] **8.1** Assistant IA (Vercel AI Gateway) : suggestions de routine, plans de repas
- [ ] **8.2** Import/export CSV (poids, séances)
- [ ] **8.3** Intégrations santé : Apple Health, Google Fit
- [ ] **8.4** Mode social : amis, partage de PR, challenges
- [ ] **8.5** Coach virtuel : feedback sur la séance via IA
- [ ] **8.6** Multi-langue (fr / en) via next-intl

---

## 9. Monétisation & Billing

- [ ] **9.1** Définir les tiers : Free / Pro (limites de routines, IA, exports)
- [ ] **9.2** Intégrer Stripe (checkout + customer portal)
- [ ] **9.3** Gestion des abonnements en DB + webhooks Stripe
- [ ] **9.4** Paywall sur fonctionnalités Pro
- [ ] **9.5** Page pricing + comparaison

---

## 10. Qualité, SEO & Légal

- [ ] **10.1** Tests unitaires sur la logique métier (calculs macros, 1RM, etc.)
- [ ] **10.2** Tests E2E des flux critiques (signup, créer routine, logger séance)
- [ ] **10.3** Sitemap + robots.txt + balises OG
- [ ] **10.4** Pages légales : CGU, politique de confidentialité, mentions
- [ ] **10.5** Bandeau cookies + consentement RGPD
- [ ] **10.6** Sentry + Vercel Analytics + Speed Insights

---

## 11. Déploiement & Lancement

- [ ] **11.1** CI GitHub Actions : lint + typecheck + tests sur PR
- [ ] **11.2** Déploiement preview automatique web (Vercel)
- [ ] **11.3** Build mobile via EAS (preview + production)
- [ ] **11.4** Soumission App Store + Google Play
- [ ] **11.5** Domaine custom + email transactionnel (Resend)
- [ ] **11.6** Lancement Product Hunt + landing finale

---

## Journal des décisions (ADR léger)

| Date | Décision | Raison |
|------|----------|--------|
| 2026-04-26 | Stack initial (voir §0) | Cohérence Vercel-native, partage de code web/mobile, time-to-market |
| 2026-04-26 | Direction « Atelier Citrus » (clair, tangerine + cobalt + lime) | Demande utilisateur : palette plus claire et énergique |
| 2026-04-26 | Next.js 16 + Tailwind v4 + Turbopack pour `apps/web` | Stack récente, dev-server quasi-instant |
| 2026-04-26 | Design tokens via `@theme inline` (Tailwind v4) | Source unique CSS vars + utilities |
| 2026-04-26 | Bascule en dark-first « Volt Athletics » (charcoal + lime electric + volt orange + cobalt ; Space Grotesk / Inter) | Demande utilisateur : direction sport-tech moderne (réf. Whoop / Strava) — glassmorphism, néons, énergie premium |
| 2026-04-26 | `/` = landing publique, dashboard sous `/dashboard` | Convention SaaS standard. Permet d'avoir une URL marketing publique sans coupler avec l'auth (à brancher en §3) |

---

_Dernière mise à jour : 2026-04-26_

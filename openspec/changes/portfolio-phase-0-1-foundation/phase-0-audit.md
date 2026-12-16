# Phase 0 Audit — Portfolio de Nicolás Pereira

Diagnosis of the repository as found at `main` `3cc3763` with a large uncommitted Phase 1 working tree, plus the change plan for Phases 0–1. Covers the eight deliverables of `SDD/change.md` §17 and the Phase 0 scope of §14. Facts come from `exploration.md` and direct source inspection; nothing here is inferred from design intent.

**Scope guard**: this document authorizes no Phase 2 work. It records what exists, what was decided, and what each later slice will touch.

## 1. Current stack

| Area | Fact |
|---|---|
| Frontend | React 19.2 + Vite 7.2 + Tailwind CSS v4 (`@tailwindcss/vite`), JavaScript/JSX, ESM |
| Location | `client/frontend` (single SPA) |
| Runtime deps | `react`, `react-dom`, `lucide-react`, `three`, `tailwindcss` |
| Dev deps | `vite`, `@vitejs/plugin-react`, `@types/three`, `playwright` (installed, no config or spec files) |
| Scripts | `dev` (`vite`), `build` (`vite build`), `preview` (`vite preview`), `test` (`node --test`) |
| Missing tooling | No lint, type-check, formatter, or E2E script |
| Deploy target | Static Vercel build; no `vercel.json` in repo (project settings are external) |
| Backend | `client/backend/**` (NestJS + Resend contact API) exists at HEAD but is deleted in the working tree |

## 2. Folder structure

```
client/frontend/
  index.html                 Spanish lang, meta/OG/Twitter, Google Fonts, favicon
  package.json               scripts + deps above
  vite.config.js             react + tailwind plugins
  components.json            shadcn scaffolding, no matching alias
  jsconfig.json              path alias scaffolding, unused
  styles.css                 826-line legacy stylesheet, unreferenced
  public/assets/             favicon.svg, lanyard-back.svg, portfolio-og.png, yop.jpg
  public/assets/projects/    13 project images
  src/
    main.jsx                 StrictMode entry, imports ./styles.css
    App.jsx                  418 lines: nav, hero, sections, contact
    projects.js              9 project records + getProjectsByGroup
    styles.css               519 lines: legacy minified block + Phase 1 append
    hero-editorial.css       237 lines: hero/header styles
    brutalist.css            154 lines: no longer imported
    components/              Folder, FluxLines(+Motion), Lanyard(+Motion),
                             LogoLoop(+Motion), FolderMotion (unreferenced)
  tests/projects.test.js     6 node:test cases, all passing
```

Repository root: `PRODUCT.md`, `SDD/change.md` (untracked), `openspec/` (untracked), `.gitignore`, `CV_Nicolas_Pereira_AnalistaProgramador.pdf` (deleted in working tree), `.concord/` (untracked, not ignored).

## 3. Main components

| Component | Role | State |
|---|---|---|
| `App.jsx` | Page shell: sticky nav + mobile menu, hero, Proyectos, Enfoque, Trayectoria, Sobre mí, Contacto | Rewritten in working tree; hardcoded `FEATURED_NAMES`, Gmail-only email, LogoLoop marquee still rendered |
| `Folder.jsx` | Project details panel (objective, contribution, implementation) | Working; `rel` hardening pending |
| `Lanyard.jsx` + `LanyardMotion.jsx` | Hero portrait 3D effect | Working; reduced-motion handled via `breeze:0` |
| `FluxLines.jsx` + `FluxLinesMotion.jsx` | Background line effect | Working; reduced-motion gated |
| `LogoLoop.jsx` + `LogoLoopMotion.jsx` | Technology marquee fetching 17 simple-icons CDN logos | Working but out of scope per §9.2; slated for removal |
| `FolderMotion.jsx` | 2,192-line ReactBits folder animation | Unreferenced, dead |
| `projects.js` | 9 records + `getProjectsByGroup` | Working; featured selection lives in `App.jsx`, not data |
| `tests/projects.test.js` | Data shape, groups, demo/repo separation, statuses | 6/6 passing |

## 4. Visual system

- **Palette**: dark editorial base (`--ink`, `--paper`, `--muted`, `--line`, `--violet`) declared in `src/styles.css` `:root`; `hero-editorial.css` declares a second local `:root` with overlapping tokens.
- **Typography**: Instrument Serif (display), Manrope (body), DM Mono (mono), loaded from Google Fonts.
- **Layout**: numbered section kickers `01`–`05`, sticky translucent header, featured/secondary project grid with `.is-secondary` cards, two contact cards plus a channel row.
- **Motion**: Three.js/ReactBits effects (Lanyard, FluxLines, LogoLoop) plus CSS transitions; reduced-motion paths exist but are unverified in a browser.
- **Cascade risk**: `styles.css` is imported from `main.jsx` while `hero-editorial.css` is imported from `App.jsx`, so ordering depends on module traversal; legacy minified rules coexist with appended Phase 1 rules and override each other by source order and specificity.

## 5. Problems detected

| # | Problem | Impact |
|---|---|---|
| P1 | Email CTAs use only a Gmail compose URL; no `mailto:` | Violates §10.3 ("must not depend exclusively on Gmail") |
| P2 | Hero has no discreet profile/CV link; CV PDF is deleted with no replacement asset | Violates §4.2 profile link requirement |
| P3 | LogoLoop marquee still promotes 17 technologies as decoration | Violates §9.2 and §16.10 |
| P4 | Featured projects hardcoded as `FEATURED_NAMES` in `App.jsx` | Content/presentation coupling; violates the data-separation principle |
| P5 | CSS cascade split across two import sites; dead selectors for removed markup | Unpredictable dev/prod ordering; maintenance drag |
| P6 | Dead assets: `src/brutalist.css`, root `styles.css`, `FolderMotion.jsx`, `components.json`, `jsconfig.json` | Review noise and false affordances |
| P7 | Mobile menu has no Escape or outside-click close, no focus return | Accessibility gap |
| P8 | `PRODUCT.md` is stale (NestJS/Resend API, local API URL, `client/frontend/assets/…`, "migration when needed") | Misleads every downstream phase |
| P9 | No browser/responsive/a11y/console evidence exists | Phase 1 cannot be declared validated |
| P10 | SENADE duration conflicts between sources (§5.2 C says ~2 min; `projects.js` and the timeline say ~20 min) | Cannot publish either figure |
| P11 | `SDD/`, `openspec/`, `.concord/` are untracked; `.concord/` is not ignored | Artifact hygiene and accidental-commit risk |

## 6. Existing features to preserve

Per §3 and `PRODUCT.md`:

- Spanish copy in a direct, conversational voice; dark, minimalist, editorial identity.
- Personal identity: Nicolás Pereira, Montevideo, Uruguay, availability statement.
- Portrait (`public/assets/yop.jpg`) and favicon (`public/assets/favicon.svg`) assets.
- The nine-project inventory with its demo and repository links; no project may be dropped without justification.
- Contact channels: email, LinkedIn, GitHub (WhatsApp already present in the working tree).
- Lanyard, FluxLines, and Folder components; reduced-motion behavior.
- Project data unit tests.
- Static Vercel build target.

## 7. Implementation risks

| Risk | Likelihood | Mitigation |
|---|---|---|
| Uncommitted 1,528-line baseline exceeds the 400-line review budget | High | Chained PRs; `size:exception` only where atomic |
| Backup loss while restructuring the working tree | Medium | Tag `backup/phase-1-wip` + exported patch/status before any edit |
| CSS cleanup regresses layout | Medium | 375/768/1440 captures in PR 7; one CSS entry point |
| Deleting motion components breaks imports | Low | Import grep + `npm run build` gate |
| Phase 2 scope bleed from existing card styling | Medium | Explicit boundary below; keep grid, redesign nothing |
| Publishing an unconfirmed SENADE metric | Medium | Keep the conflict open; owner confirmation required |
| Lost pre-existing deletions (backend, CV) | Low | Never reset/stash/restore; commit scope limited per PR |

## 8. Phased change plan

| Phase | Slice | Content | Gate |
|---|---|---|---|
| 0 | PR 1 | Branch/tag/patch backup, this audit, `PRODUCT.md` reconciliation, `.gitignore` hygiene | `git check-ignore`, `git grep` on `PRODUCT.md` |
| 1a | PR 2 | Adopt the working-tree baseline (CSS, `App.jsx`, `main.jsx`, `index.html`) and confirm backend/CV deletions | `npm test`, `npm run build`, preview |
| 1b | PR 3 | `mailto:` primary contact, hero LinkedIn profile link, `rel="noopener noreferrer"` | `npm test`, link inspection |
| 1c | PR 4 | Data-driven `featuredRank` tiers, remove LogoLoop/`StackMarquee`, tier tests | `npm test`, preview tiers |
| 1d | PR 5 | Nav `Inicio`, Escape/outside-click menu handling, single CSS entry, dead-selector cleanup | `npm test`, 375 px keyboard check |
| 1e | PR 6 | Delete dead assets (list below) | grep empty, `npm test`, `npm run build` |
| 4 | PR 7 | `validation.md` + `evidence/` captures at 375/768/1440, reduced motion, a11y, console, links | Evidence recorded |

### Recorded decisions

| Decision | Choice | Rationale |
|---|---|---|
| Email contact | `mailto:nicolas.psilvera@gmail.com?subject=Contacto%20desde%20el%20portfolio` as primary on the path-1 CTA and channel row; Gmail kept only as a secondary channel | §10.3 forbids Gmail-only |
| Backend | `client/backend/**` stays deleted; no contact API is restored | §13 forbids a backend without real need |
| Profile link | Hero exposes a discreet LinkedIn profile link (`https://www.linkedin.com/in/nicolas-psilvera`); no CV download | CV asset was deleted and no updated version exists; nothing may be invented |
| CV | `CV_Nicolas_Pereira_AnalistaProgramador.pdf` stays deleted | Same as above |
| Technology marquee | LogoLoop marquee removed; the compact grouped lists inside Sobre mí remain | §9.2 |
| Featured projects | `featuredRank` 1–4 in `src/projects.js` (Museo, Assistance System SVC, SENade, QRLY), exported as `featuredProjects`/`secondaryProjects` | One field carries membership and order |
| CSS entry | `src/styles.css` is the only global import: `@import "tailwindcss";` then `@import "./hero-editorial.css";`; `App.jsx` drops its import | Makes dev and prod ordering identical |
| Dead assets to delete | `src/brutalist.css`, `client/frontend/styles.css`, `src/components/FolderMotion.jsx`, `src/components/LogoLoop.jsx`, `src/components/LogoLoopMotion.jsx`, `client/frontend/components.json`, `client/frontend/jsconfig.json` | All unimported or unreferenced |
| Unreferenced images | Retained: `projects/assistance-system.jpg`, `projects/museo-ezequiel-zamora.jpg`, `projects/qrly-album.jpg`, root `akumiPersonaje.png` | Possible Phase 2 evidence; deletion needs approval |

### Open conflict — SENADE duration (unresolved)

`SDD/change.md` §5.2 C states the process went from roughly five hours to "unos dos minutos"; `client/frontend/src/projects.js` and the working-tree timeline state "~20 minutos". Both cannot be published. Owner confirmation is pending and **no value is chosen in this change**. Until confirmed, the metric must not be added or changed; the conflict is carried into the Phase 3 content work.

### Obsolete `PRODUCT.md` claims (reconciled in PR 1)

| Stale claim | Reality |
|---|---|
| React/Tailwind migration approved "when needed" | Already migrated and deployed as the current stack |
| NestJS API + Resend for contact; frontend defaults to a local API URL | Backend deleted; contact is a `mailto:` link with no API |
| Visitors reach out "by email or the contact form" | No form exists; contact paths are email, LinkedIn, GitHub, WhatsApp |
| Portrait at `client/frontend/assets/yop.jpg`, favicon at `client/frontend/assets/favicon.svg` | Assets live under `client/frontend/public/assets/` |
| Commitments include ReactBits LogoLoop | LogoLoop is removed; Lanyard, FluxLines, Folder remain |
| Project data and experience maintained in `App.jsx`; repositories exist for three projects | Data lives in `src/projects.js`; all nine projects have repositories |

### Precedence

`SDD/change.md` is the governing product specification. `PRODUCT.md` is a derived contract and must agree with it; where they differ, `SDD/change.md` wins and `PRODUCT.md` is corrected. Implementation artifacts (`proposal.md`, `design.md`, `tasks.md`) sit below both.

### Phase 2 boundary

Frozen until Phase 1 is validated: card redesign, case-study template, evidence/screenshot content, project status and responsibility rewrites. The existing card grid, `.is-secondary` styling, and `ProjectFolder` markup stay as-is because they already carry the featured/secondary hierarchy. Work that only reorganizes what exists belongs to Phase 1; work that adds depth belongs to Phase 2.

# Tasks: Portfolio Phase 0–1 Foundation

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | ~5,900–6,150 (WIP 1,528 + ~4,370 deletions + ~250–350 new) |
| 400-line budget risk | High |
| Chained PRs recommended | Yes |
| Suggested split | PR 1 docs → PR 2 baseline → PR 3 links → PR 4 tiers/marquee → PR 5 nav/CSS → PR 6 deletions → PR 7 validation |
| Delivery strategy | ask-on-risk |
| Chain strategy | pending |

Decision needed before apply: Yes
Chained PRs recommended: Yes
Chain strategy: pending
400-line budget risk: High

WIP diff is 1,528 lines (1,013+/515−). PR 2 (hero-editorial.css 310 + styles.css 504 + App.jsx 492) and PR 6 deletions (~FolderMotion.jsx 2,192; ~LogoLoopMotion.jsx 1,166) exceed 400: need `size:exception` or stacked 2a→2b→2c (~815/492/220).

### Suggested Work Units

| Unit | Goal (est. lines) | PR | Focused test | Runtime harness | Rollback |
|------|------|-----------|----------------------|-----------------|-------------------|
| 1 | Audit/docs ~300 | PR 1 | `git grep -nE "NestJS\|Resend" PRODUCT.md` | branch/tag/patch | PR 1 files |
| 2 | WIP baseline + removals ~1,525; split 2a→2b→2c, `size:exception` | PR 2 | `cd client/frontend && npm test` | `npm run build` + preview | baseline; git restore |
| 3 | `mailto:` + hero link ~50 | PR 3 | `cd client/frontend && npm test` | preview links/rel | `App.jsx`, `Folder.jsx` |
| 4 | Tiers + marquee + tests ~150 | PR 4 | `cd client/frontend && npm test` | preview tiers, no simple-icons | data, tests, App, CSS |
| 5 | Nav a11y + cascade ~200 | PR 5 | `cd client/frontend && npm test` | preview 375 keyboard/menu | `App.jsx`, CSS |
| 6 | Deletions ~4,374, `size:exception` | PR 6 | `cd client/frontend && npm test` | `npm run build` | git restore |
| 7 | Validation ~120 | PR 7 | `cd client/frontend && npm test` | preview screenshots | `validation.md`, `evidence/` |

## Phase 1: Safety, Audit & Docs (PR 1)

- [x] 1.1 Branch `feat/phase-0-1-foundation` (no reset), tag `backup/phase-1-wip`, export patch+status to `$TEMP`; verify all exist.
- [x] 1.2 Write `openspec/changes/portfolio-phase-0-1-foundation/phase-0-audit.md`: eight SDD 17 headings, recorded decisions, SENADE conflict unresolved (`~2 min` vs `~20 min`), obsolete `PRODUCT.md` claims, `SDD/change.md` precedence.
- [x] 1.3 Reconcile `PRODUCT.md`: React/Vite/Tailwind, `mailto:`, `public/assets/`, drop LogoLoop; verify `git grep -nE "NestJS|Resend|client/frontend/assets/" PRODUCT.md` empty.
- [x] 1.4 `.gitignore`: add `.concord/`, drop CV line, track `SDD/` + `openspec/`; verify `git check-ignore -v SDD/change.md openspec/config.yaml` empty and `.concord/` not listed.
- [x] 1.5 Commit PR 1; verify only later-slice files remain unstaged.

## Phase 2: Baseline Adoption & Confirmed Removals (PR 2)

- [x] 2.1 Commit baseline `client/frontend/src/hero-editorial.css`, `client/frontend/src/styles.css`, `client/frontend/src/main.jsx`; verify `cd client/frontend && npm test`.
- [x] 2.2 Commit baseline `client/frontend/src/App.jsx`; verify `npm run build` + preview.
- [x] 2.3 Commit `client/frontend/index.html` + delete `client/backend/**`, `CV_Nicolas_Pereira_AnalistaProgramador.pdf`; verify `git ls-files client/backend` empty.
- [x] 2.4 Record `size:exception` if PR 2 atomic; verify no Phase 2 artifacts.

## Phase 3: Contact & Profile Links (PR 3)

- [x] 3.1 `client/frontend/src/App.jsx`: `MAILTO_URL` for path-1 CTA + channel row; Gmail secondary only; keep WhatsApp; verify `mailto:` href.
- [x] 3.2 `client/frontend/src/App.jsx`: hero LinkedIn link (`https://www.linkedin.com/in/nicolas-psilvera`); `rel="noopener noreferrer"` on external links in `App.jsx` + `client/frontend/src/components/Folder.jsx`; verify no CV/`.pdf` refs; commit PR 3.

## Phase 4: Data Tiers, Marquee Removal & Tests (PR 4)

- [x] 4.1 `client/frontend/src/projects.js`: `featuredRank` 1–4 (Museo, SVC, SENade, QRLY); export `featuredProjects`, `secondaryProjects`; keep `getProjectsByGroup`.
- [x] 4.2 `client/frontend/tests/projects.test.js`: featured order/ranks, partition, secondary 5, groups 3/5/1; verify `cd client/frontend && npm test`.
- [x] 4.3 `client/frontend/src/App.jsx`: remove `FEATURED_NAMES`, `tech`, `LogoLoop`, `StackMarquee`; import tiers; keep `.stack-compact` lists.
- [x] 4.4 `client/frontend/src/styles.css`: delete `.logo-loop*`, `.logo-loop-slot`, `.stack-loading`, `.tech-logo-name`; verify no marquee/simple-icons; commit PR 4.

## Phase 5: Navigation Accessibility & Cascade (PR 5)

- [ ] 5.1 `client/frontend/src/App.jsx`: add `Inicio` → `#inicio`, `navRef`, `menuToggleRef`, Escape/outside `pointerdown` effect closing menu and focusing toggle; verify 375 px.
- [ ] 5.2 `client/frontend/src/styles.css` + `client/frontend/src/App.jsx`: single CSS entry with `@import "tailwindcss";` then `@import "./hero-editorial.css";`; drop App import; verify build order.
- [ ] 5.3 `client/frontend/src/hero-editorial.css`: drop `:root`, alias `--hero-*`, use `var(--header-h)`; define `--header-h`, `scroll-padding-top` in `client/frontend/src/styles.css`.
- [ ] 5.4 `client/frontend/src/styles.css`: delete design-listed dead selectors, regroup sections, focus/reduced-motion block; verify grep/focus/anchors; commit PR 5.

## Phase 6: Dead Asset Deletion (PR 6; `size:exception`)

- [ ] 6.1 Confirm unreferenced; delete `client/frontend/src/brutalist.css`, `client/frontend/styles.css`, `client/frontend/src/components/FolderMotion.jsx`, `client/frontend/src/components/LogoLoop.jsx`, `client/frontend/src/components/LogoLoopMotion.jsx`, `client/frontend/components.json`, `client/frontend/jsconfig.json`; retain images; note in audit.
- [ ] 6.2 Verify grep empty, `cd client/frontend && npm test` + `npm run build`; commit PR 6.

## Phase 7: Validation Evidence (PR 7)

- [ ] 7.1 Create `openspec/changes/portfolio-phase-0-1-foundation/validation.md`; record `cd client/frontend && npm test` + `npm run build` outcomes.
- [ ] 7.2 Capture 375/768/1440 screenshots (hero, nav, tiers, timeline, contact) in `openspec/changes/portfolio-phase-0-1-foundation/evidence/`; record no scroll/clipping.
- [ ] 7.3 Record reduced-motion, keyboard/focus, `<h1>`/headings, alt text, console, simple-icons, link results, scope guard; commit PR 7.

## Out of Scope

Phase 2 cards/case studies, canonical/sitemap/performance, backend restore, new dependencies, CV download, invented metrics.

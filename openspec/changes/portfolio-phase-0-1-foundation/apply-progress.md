# Apply Progress — portfolio-phase-0-1-foundation

**Mode**: Standard (strict_tdd: false)
**Branch**: `feat/phase-0-1-foundation` (from `main` `3cc3763`, working tree preserved)
**Slices applied**: PR 1 (`d2ecb124b0817e10a93b83b8a7ed887cc91d8621`), PR 2 (`213af00`), PR 3 (`326d6e7`), PR 4 (`fb7a560`)

## Completed Tasks

### PR 1 — Phase 0 audit, docs reconciliation, repo hygiene

- [x] 1.1 Branch `feat/phase-0-1-foundation`, tag `backup/phase-1-wip`, exported patch + status to temp; verified.
- [x] 1.2 Wrote `phase-0-audit.md` (eight SDD 17 headings, decisions, unresolved SENADE conflict, obsolete PRODUCT claims, SDD precedence, Phase 2 boundary, phased plan).
- [x] 1.3 Reconciled `PRODUCT.md` to React 19/Vite 7/Tailwind v4, `mailto:` + LinkedIn/GitHub/WhatsApp, `public/assets/`, LogoLoop dropped, data in `src/projects.js`, `SDD/change.md` precedence.
- [x] 1.4 `.gitignore`: added `.concord/`, removed CV filename line, kept `.atl/`.
- [x] 1.5 Committed only `.gitignore`, `PRODUCT.md`, `phase-0-audit.md` (184 changed lines: 171+, 13−).

### PR 2 — Baseline adoption & confirmed removals (`size:exception`)

- [x] 2.1 Committed baseline `client/frontend/src/hero-editorial.css`, `client/frontend/src/styles.css`, `client/frontend/src/main.jsx`; `npm test` 6/6 pass.
- [x] 2.2 Committed baseline `client/frontend/src/App.jsx`; `npm run build` succeeded; `vite preview` smoke check returned HTTP 200.
- [x] 2.3 Committed `client/frontend/index.html` and deleted `client/backend/**` (12 tracked files) + `CV_Nicolas_Pereira_AnalistaProgramador.pdf`; `git ls-files` empty for both.
- [x] 2.4 `size:exception` recorded (atomic PR 2, 1,525 changed lines vs 1,700 authorized); no Phase 2 artifact touched.

### PR 3 — Contact & profile links

- [x] 3.1 Added `MAILTO_URL` (`mailto:nicolas.psilvera@gmail.com?subject=Contacto%20desde%20el%20portfolio`); the path-1 CTA `Hablemos de tu proyecto` and the `.contact-channels-row` email entry now use it (aria-label `Enviar correo electrónico`). `GMAIL_COMPOSE_URL` survives only on the path-2 secondary `Escribir por Gmail` link; WhatsApp links unchanged.
- [x] 3.2 Added the discreet hero LinkedIn link (`LINKEDIN_URL`) in `.hero-actions` reusing `.text-link` (no CSS added); extracted `LINKEDIN_URL`/`GITHUB_URL` constants; normalized every external anchor to `rel="noopener noreferrer"` in `App.jsx` (7 anchors) and `Folder.jsx` (2 anchors). No CV/`.pdf` link or asset introduced; committed PR 3 as `326d6e7`.

### PR 4 — Data tiers, marquee removal & tests

- [x] 4.1 `featuredRank` added to exactly four records (`Museo Ezequiel Zamora` 1, `Assistance System SVC` 2, `Bot de consulta de carnés SENade` 3, `QRLY` 4); `projects.js` now exports `featuredProjects` (numeric filter, ascending rank sort) and `secondaryProjects` (remaining records in original order); `projects` and `getProjectsByGroup` semantics unchanged (3/5/1).
- [x] 4.2 Kept the 6 existing tests and added 3 tier tests: approved featured order with ranks `[1,2,3,4]`, partition of all 9 with no overlap/duplicates and secondary length 5, and original order + group counts preserved; `npm test` 9/9 pass.
- [x] 4.3 Removed `FEATURED_NAMES`, the `tech` array, the lazy `LogoLoop` import, the `StackMarquee` component and its usage, and the now-unused `useEffect`/`useRef` imports; `App.jsx` imports `featuredProjects`/`secondaryProjects` from `./projects.js`; `.stack-compact` grouped lists untouched.
- [x] 4.4 Deleted `.logo-loop`, `.logo-loop-track`, `.logo-loop:hover .logo-loop-track`, `@keyframes loop`, `.logo-item`, `.logo-item:after`, `.logo-loop-slot` (all three variants), `.stack-loading` (keeping `.folder-loading`) and both `.tech-logo-name` blocks; grep for marquee/simple-icons selectors in `App.jsx`/`styles.css` is empty; committed PR 4 as `fb7a560`.

## Files Changed

### PR 1

| File | Action | What Was Done |
|---|---|---|
| `.gitignore` | Modified | Added `.concord/`; dropped `CV_Nicolas_Pereira_AnalistaProgramador.pdf` line |
| `PRODUCT.md` | Modified | Reconciled stale stack/contact/assets/commitments/evidence claims |
| `openspec/changes/portfolio-phase-0-1-foundation/phase-0-audit.md` | Created | Phase 0 audit + change plan |

### PR 2 (commit `213af00`)

| File | Action | What Was Done |
|---|---|---|
| `client/frontend/src/hero-editorial.css` | Modified | Pre-existing Phase 1 editorial hero/header baseline adopted as-is (310 lines: 120+, 190−) |
| `client/frontend/src/styles.css` | Modified | Pre-existing Phase 1 global stylesheet append adopted as-is (504 lines added) |
| `client/frontend/src/App.jsx` | Modified | Pre-existing Phase 1 page shell adopted as-is (492 lines: 383+, 109−) |
| `client/frontend/src/main.jsx` | Modified | Pre-existing Phase 1 entry import adopted as-is (1 line removed) |
| `client/frontend/index.html` | Modified | Pre-existing Phase 1 head/meta baseline adopted as-is (6 lines: 3+, 3−) |
| `client/backend/**` (12 files) | Deleted | Retired NestJS contact API removed per recorded decision |
| `CV_Nicolas_Pereira_AnalistaProgramador.pdf` | Deleted | Stale CV removed per recorded decision (no replacement asset) |

Intentionally uncommitted (later docs slice): `SDD/`, `openspec/config.yaml`, `openspec/changes/**` (`exploration.md`, `proposal.md`, `design.md`, `tasks.md`, `state.yaml`, `specs/**`, `apply-progress.md`).

### PR 3 (commit `326d6e7`)

| File | Action | What Was Done |
|---|---|---|
| `client/frontend/src/App.jsx` | Modified | `MAILTO_URL` primary email (path-1 CTA + channel row), Gmail demoted to path-2 secondary, hero LinkedIn link, `LINKEDIN_URL`/`GITHUB_URL` constants, `rel="noopener noreferrer"` on all external anchors |
| `client/frontend/src/components/Folder.jsx` | Modified | `rel="noopener noreferrer"` on project demo/repository links |

PR 3 changed lines: 32 (22+, 10−) vs 250 authorized.

### PR 4 (commit `fb7a560`)

| File | Action | What Was Done |
|---|---|---|
| `client/frontend/src/projects.js` | Modified | `featuredRank` on 4 records; exports `featuredProjects`, `secondaryProjects` (11+, 4−) |
| `client/frontend/tests/projects.test.js` | Modified | 3 new tier tests; 6 existing tests untouched (41+, 1−) |
| `client/frontend/src/App.jsx` | Modified | `FEATURED_NAMES`, `tech`, `LogoLoop` lazy import, `StackMarquee` removed; tiers imported from data (2+, 50−) |
| `client/frontend/src/styles.css` | Modified | Marquee/loading/logo-name selectors and `@keyframes loop` removed (5+, 21−) |

PR 4 changed lines: 135 (59+, 76−) vs 300 authorized.

## Work Unit Evidence

### PR 1

| Evidence | Result |
|---|---|
| Focused test command | `cd client/frontend && npm test` → 6/6 pass |
| `PRODUCT.md` grep | `git grep -nE "NestJS\|Resend\|client/frontend/assets/" PRODUCT.md` → empty (exit 1) |
| Ignore hygiene | `git check-ignore -v SDD/change.md openspec/config.yaml` → empty (exit 1); `git check-ignore -v .concord/cloud-agents/68fe6f038ec99e04.json` → `.gitignore:11:.concord/` |
| Backup evidence | `phase1-wip.patch` (73,950 bytes, 1,946 lines) and `phase1-wip.status` (686 bytes, 22 lines) in temp dir |
| Runtime harness | N/A — docs/config slice only; no browser boundary changed |
| Rollback boundary | Revert commit `d2ecb12`; working-tree client changes, deletions, tag, and branch untouched |

### PR 2

| Evidence | Result |
|---|---|
| Focused test command | `cd client/frontend && npm test` → 6 pass, 0 fail (`node --test`, 111.99 ms) |
| Runtime harness | `npm run build` → `✓ built in 4.66s` (1695 modules, 1 chunk-size warning: `Lanyard` 534.25 kB); `npx vite preview --port 4174` → `GET /` HTTP 200, `<title>Nicolás Pereira — Software Developer</title>`; server stopped afterwards |
| Removal gate | `git ls-files client/backend` → empty; `git ls-files CV_Nicolas_Pereira_AnalistaProgramador.pdf` → empty |
| Budget | 1,525 changed lines (1,010+, 515−) vs 1,700 authorized by `size:exception` (`pr2-baseline-adoption-20261216-01`) |
| Phase 2 guard | No `src/projects.js`, test, tier, marquee, nav, or dead-asset change in the diff |
| Rollback boundary | Revert commit `213af00`; restores the five baseline files and the retired backend/CV without touching PR 1, PR 3+, or untracked artifacts |

### PR 3

| Evidence | Result |
|---|---|
| Focused test command | `cd client/frontend && npm test` → 6 tests, 6 pass, 0 fail (`node --test`, 109.71 ms) |
| Runtime harness | `npm run build` → `✓ built in 3.60s` (1695 modules, same baseline chunk warning: `Lanyard` 534.25 kB). Built bundle contains `mailto:nicolas.psilvera@gmail.com?subject=Contacto%20desde%20el%20portfolio`. `npx vite preview --port 4175` + Playwright (system Edge) at 375/768/1440: `mailto` on path-1 CTA and channel row, exactly 1 Gmail anchor (`Escribir por Gmail`), 7 http anchors all with `rel="noopener noreferrer"`, 0 `.pdf`/`curriculum` hrefs, hero LinkedIn link with accessible name, 1 `<h1>`, 0 console errors, no horizontal overflow (`scrollWidth === clientWidth` at all three widths) |
| Anchor rel gate | `grep -rn 'rel="noreferrer"' src/App.jsx src/components/Folder.jsx` → no matches; `noopener noreferrer` count 7 (App) + 2 (Folder) |
| CV guard | `grep -rniE "\.pdf\|curriculum\|CV_" src/ index.html` → empty |
| Budget | 32 changed lines (22+, 10−) vs 250 authorized (`pr3-contact-profile-links-20261216-01`) |
| PR boundary guard | Diff touches only `App.jsx` + `Folder.jsx`; no marquee/`featuredRank`/nav/CSS/`projects.js` change in commit `326d6e7` |
| Rollback boundary | Revert commit `326d6e7`; restores Gmail-compose primary email and `rel="noreferrer"`, removes the hero LinkedIn link; PR 1/2, later slices, and untracked artifacts untouched |

### PR 4

| Evidence | Result |
|---|---|
| Focused test command | `cd client/frontend && npm test` → 9 tests, 9 pass, 0 fail (`node --test`, 113.53 ms): 6 pre-existing + 3 new tier tests |
| Runtime harness | `npm run build` → `✓ built in 3.75s` (1693 modules, same baseline `Lanyard` 534.25 kB chunk warning, no `LogoLoop` chunk emitted). `npx vite preview --port 4176` + Playwright (system Edge) at 1440×900: featured order `[Museo Ezequiel Zamora, Assistance System SVC, Bot de consulta de carnés SENade, QRLY]`, secondary `[Qubik Timer, NEZT, Suárez Vóley, LS Acondicionadores, Telegram Lead Bot]`, `04 / CASOS PRINCIPALES` heading, `.logo-loop/.logo-loop-slot/.logo-loop-track/.logo-item/.tech-logo-name` node count 0, `.stack-compact` groups `01 / BACKEND`, `02 / FRONTEND`, `03 / DATOS & SERVICIOS` intact, 0 `simple-icons` and 0 `jsdelivr` requests (19 total), 1 `<h1>`, 0 console errors; server stopped afterwards |
| Marquee grep gate | `grep -nE "logo-loop\|logo-item\|stack-loading\|tech-logo-name\|keyframes loop\|simple-icons" src/styles.css` → empty (exit 1); `grep -nE "FEATURED_NAMES\|LogoLoop\|StackMarquee\|simple-icons\|logo-loop" src/App.jsx` → empty (exit 1); `grep -rn "animation:loop\|@keyframes loop" src/` → empty (exit 1) |
| Budget | 135 changed lines (59+, 76−) vs 300 authorized (`pr4-tiers-marquee-tests-20261216-01`) |
| PR boundary guard | Commit `fb7a560` touches only `projects.js`, `tests/projects.test.js`, `App.jsx`, `styles.css`; no nav/a11y change, no `hero-editorial.css` import-order change, no deletion (LogoLoop/LogoLoopMotion removed in PR 6) |
| Rollback boundary | Revert commit `fb7a560`; restores the `FEATURED_NAMES`/`tech`/`StackMarquee` markup and marquee CSS, leaving PR 1–3 and untracked artifacts untouched |

## Deviations from Design

None — PR 2 is an adoption slice: the pre-existing working tree was committed as-is, with no application-code edits.

PR 3 follows D3 exactly (mailto primary, Gmail path-2 secondary). One deliberate micro-decision: the mailto anchors carry no `target="_blank"`/`rel`, because a `mailto:` navigation is not an external web navigation (avoids a stray blank tab); every `http(s)` anchor has `rel="noopener noreferrer"`. The hero profile link reuses the existing `.text-link` class inside `.hero-actions` instead of introducing new CSS, because CSS is owned by PR 4/PR 5.

PR 4 follows D2 exactly. Two small decisions inside the assigned scope: (1) the removed `StackMarquee` was the only consumer of `useEffect`/`useRef` in `App.jsx`, so those imports were dropped with it (PR 5 re-introduces `useEffect`/`useRef` for the nav effect); (2) `.portfolio-logo-loop` was deleted together with the other marquee rules because it only styled the `LogoLoop` wrapper being removed — it is not part of the broader PR 5 dead-selector sweep. New test names are written in Spanish to match the existing `projects.test.js` suite convention; all other artifacts stay in English. No spacing change was made to `.stack-compact`: the stand-alone `.stack-groups{margin-top:56px}` rhythm is left for the PR 5 reorganization.

## Remaining Tasks

- [ ] 5.1–5.4 (PR 5 nav a11y + cascade)
- [ ] 6.1–6.2 (PR 6 dead asset deletion; `size:exception`)
- [ ] 7.1–7.3 (PR 7 validation evidence)

## Status

15/15 PR 1 + PR 2 + PR 3 + PR 4 tasks complete. Ready for independent verification before PR 5.

# Exploration: portfolio-phase-0-1-foundation

## Current State

### Stack and repository structure

- Frontend lives in `client/frontend`: React 19 + Vite 7 + Tailwind CSS v4, JavaScript/JSX, ESM, static Vite build intended for Vercel (`client/frontend/package.json`, `client/frontend/vite.config.js`).
- Scripts: `dev` (`vite`), `build` (`vite build`), `preview` (`vite preview`), `test` (`node --test`). No lint, type-check, formatter, or E2E script.
- Dependencies include `react`, `react-dom`, `lucide-react`, `three`, Tailwind/Vite plugins; `playwright` is a devDependency but there is no Playwright config, test file, or script.
- App entry: `client/frontend/src/main.jsx` renders `App.jsx` inside `React.StrictMode` and imports `./styles.css`.
- Data module: `client/frontend/src/projects.js` contains 9 projects and `getProjectsByGroup`. Tests in `client/frontend/tests/projects.test.js` cover data shape, groups, demo/repo separation, statuses, and two project facts. I ran `cd client/frontend && npm test`: all 6 tests pass. I did not run a build or browser check (no build output should be created during explore).
- Components: `src/components/` contains thin wrappers `Folder.jsx`, `FluxLines.jsx`, `Lanyard.jsx`, `LogoLoop.jsx` and large ReactBits-derived motion components (`*Motion.jsx`). `FolderMotion.jsx` is 2,192 lines and is unreferenced; `Folder.jsx` is a small project-details panel. `three` is used by `LanyardMotion.jsx`.
- Styles: `src/styles.css` is the imported global stylesheet; it begins with 15 minified legacy lines and then appends ~503 lines under a comment `Phase 1 — Dark Editorial System: Projects Tiers, Approach, Compact Stack & Dual Contact`. `src/hero-editorial.css` contains hero/header styles and is imported by `App.jsx`. `src/brutalist.css` exists but is no longer imported. A separate `client/frontend/styles.css` (826 lines, old beige design) exists at the frontend root and is unreferenced.
- `client/frontend/index.html` has Spanish language, viewport, theme-color, description, Open Graph/Twitter tags, favicon link, Google Fonts (DM Mono, Instrument Serif, Manrope), and title. No canonical URL, sitemap, or robots.txt is present under `client/frontend/public/` (only `assets/`).
- `PRODUCT.md` exists at repo root. `SDD/change.md` exists at repo root as the product/specification source. `openspec/config.yaml` exists, but `openspec/changes/`, `openspec/changes/archive/`, and `openspec/specs/` are otherwise empty. No persisted Phase 0 audit/plan, proposal, design, tasks, or verify report exists.
- No `vercel.json` or repository-level deployment config was found; Vercel project settings / build root are external to the repo.

### Working tree vs HEAD

Current branch: `main`, tracking `origin/main`, HEAD `3cc3763` (2026-11-21, "Make social preview safe for square crops"). The working tree has a large uncommitted Phase 1 attempt plus unrelated deletions:

- Modified tracked files:
  - `.gitignore` — adds `.atl/` only.
  - `client/frontend/index.html` — updates theme-color from beige `#eee6d6` to dark `#09090d`, and replaces meta/OG descriptions with SDD section 12.1 copy. Title already matched SDD.
  - `client/frontend/src/App.jsx` — substantial rewrite relative to HEAD (492 changed lines): new dark editorial hero copy/identifiers/CTAs; nav order Proyectos/Enfoque/Trayectoria/Sobre mí/Contacto with sticky header and mobile menu; section numbering 01–05; featured/secondary project grouping; new Enfoque section with four pillars; revised timeline; revised Sobre mí; compact stack block; dual contact cards; WhatsApp/contact channel row.
  - `client/frontend/src/hero-editorial.css` — dark palette, sticky translucent header, hero grid/typography/CTAs/portrait sizing, responsive rules.
  - `client/frontend/src/main.jsx` — removes `import './brutalist.css';`, leaving `brutalist.css` dead.
  - `client/frontend/src/styles.css` — appends Phase 1 grid/card/detail/approach/stack/contact CSS after legacy minified rules.
- Deleted tracked files (unstaged):
  - `CV_Nicolas_Pereira_AnalistaProgramador.pdf` (105 KB PDF at HEAD).
  - All 12 files under `client/backend/**`: NestJS contact API (`contact.controller.ts`, `contact.service.ts`, DTO, app module, main, configs, README, `.env.example`, package.json, `.cursor/mcp.json`). HEAD backend sent contact email through Resend. Working tree has no backend and no contact form.
- Untracked files/directories:
  - `SDD/change.md` (spec source, untracked).
  - `openspec/config.yaml` (SDD config, untracked).
  - `.concord/cloud-agents/` files (local agent artifacts, untracked and not gitignored).
  - `openspec/changes/portfolio-phase-0-1-foundation/exploration.md` (this artifact).

HEAD baseline differs meaningfully from working tree: HEAD had hero name "Nicolás Pereira", standalone stack section with marquee, project groups by `trabajos`/`propios`/`colaboraciones`, single Gmail contact CTA, and a beige/brutalist CSS layer referenced from `main.jsx`. The working tree already contains most of the Phase 1 redesign, but it was written before a Phase 0 audit/plan artifact and without visual validation evidence. Tracked diff stat is 19 files, 1,013 insertions, 515 deletions (before counting untracked artifacts), already above the default 400-line review budget.

### Phase 0 status (Audit)

No persisted Phase 0 deliverable exists. `SDD/change.md` is the specification/request, not the audit result. There is no document recording stack/structure/components/visual-system/problems/existing-features/risks/execution plan as required by section 17 "Primer paso" and section 14 Fase 0.

Present facts that can feed Phase 0:

- Stack, structure, styles, components, and scripts are identifiable (above).
- Existing functionality that must be preserved per SDD section 3 and `PRODUCT.md`: Spanish copy, dark/minimal identity, portrait/favicon assets, project inventory and demo/repository links, GitHub/LinkedIn/email channels, availability statement, lazy decorative effects, reduced-motion handling in FluxLines/LogoLoop/Lanyard, and existing unit tests for project data.
- Links currently referenced: Gmail compose URL, WhatsApp URL, GitHub profile, LinkedIn profile; project demo URLs for Museo, Bot SENade, Qubik, NEZT, Suárez Vóley, LS Acondicionadores; repositories for all projects that have `repo`. No mailto link; no contact API call; no CV link.
- Static responsive/cascade concerns visible before browser validation: legacy minified rules and appended Phase 1 rules coexist in `src/styles.css` and override each other by source order/specificity (e.g., old `.project-trigger`, `.portrait-wrap`, `.contact-section`, `.contact-layout`, `.contact-form`, `.hero-layout`, `.hero-copy`, `.folder-stage` rules); `hero-editorial.css` and `styles.css` are imported from different modules (`App.jsx` vs `main.jsx`), so cascade order needs verification in the built app.
- Dead/overlapping assets and code: `src/brutalist.css`, root-level `client/frontend/styles.css`, `src/components/FolderMotion.jsx`, and legacy selectors for removed layout/contact-form markup. `components.json` and `jsconfig.json` appear to be unused ReactBits/shadcn/alias scaffolding without a matching Vite alias.
- `PRODUCT.md` is stale relative to the working tree: it still says React/Tailwind migration is "when needed", says the portfolio uses a NestJS API with Resend and defaults to a local API URL, and points to assets at `client/frontend/assets/...` whereas actual assets are under `client/frontend/public/assets/...` and the backend is deleted in the working tree.
- No link validation, browser/console check, or responsive validation artifact exists.

### Phase 1 status (Structure and positioning)

| Phase 1 requirement (SDD 14) | Current evidence | Status / gap |
|---|---|---|
| Update hero (section 4.2) | Working tree has `Construyo software con propósito.` `<h1>`, SDD description, identifiers (Software Engineering · Product Thinking · Full Stack Development · Automation), Montevideo/Uruguay availability, primary CTA `Explorar proyectos`, secondary `Hablemos`, role kicker, portrait via Lanyard with fallback image | Implemented in uncommitted work; not visually validated. Discreet CV/profile link is missing (CV PDF is deleted; no updated CV asset exists). |
| Fix navigation (section 4.1) | Wordmark targets `#inicio`; nav items target existing IDs `#proyectos`, `#enfoque`, `#trayectoria`, `#sobre-mi`, `#contacto`; mobile menu state + `aria-expanded`; sticky header | Implemented in uncommitted work; responsive/keyboard checks pending. Mobile menu has no Escape/outside-click close handler. |
| Define section hierarchy (sections 4, 11.2) | Page order: hero → Proyectos → Enfoque → Trayectoria → Sobre mí (with compact stack) → Contacto; kickers 01–05; technologies moved out of a standalone top-level section into Sobre mí | Largely implemented in uncommitted work; content in Enfoque/Trayectoria partly overlaps Phase 3. |
| Reduce technologies prominence (sections 9.1–9.2) | Standalone stack section removed; compact block inside Sobre mí has header and 3 grouped lists; `LogoLoop` marquee still renders 17 external simple-icons CDN logos; lists do not match SDD category guidance (no Calidad group with Playwright/Pytest/Postman; includes Next.js/NestJS/Node.js/Express/Tailwind/Resend/Cloudinary/Vercel; lacks FastAPI/Astro; no current-vs-previous distinction) | Partial. Prominence reduced but ticker remains and taxonomy/content needs alignment (some content work belongs Phase 3). |
| Organize projects (sections 3.3, 5.1, 14) | Working tree splits 4 featured (`Museo Ezequiel Zamora`, `Assistance System SVC`, `Bot de consulta de carnés SENade`, `QRLY`) and 5 secondary/other (Qubik, NEZT, Suárez Vóley landing, LS Acondicionadores, Telegram Lead Bot) via hardcoded `FEATURED_NAMES` in `App.jsx`; group counts shown; project detail panel is simple Objective/Aporte/Implementación | Implemented in uncommitted work; hardcoded selection should move to data or explicit config; secondary grouping no longer exposes collaboration/experiment labels beyond card type. Card grid/screenshot expansion styling already leans into Phase 2 redesign. |
| Define two contact paths (section 10) | Two contact cards with exact SDD headings/descriptions/CTAs (`Hablemos de tu proyecto`, `Conocer mi perfil`); channels row includes email, WhatsApp, GitHub, LinkedIn | Partial. Email and both CTAs rely on Gmail compose URL only; no `mailto:` and no contact form/API. SDD 10.3 explicitly says email must use a valid contact link and not depend exclusively on Gmail. `Conocer mi perfil` points to LinkedIn, not a CV. Links not verified. |

### Relevant SDD/Product constraints to carry forward

- `SDD/change.md` sections 2–3: preserve dark minimalist identity, current palette with contrast fixes, personal identity, Uruguay location, project inventory, GitHub/LinkedIn, email contact, technologies, availability; reorganize project importance without auto-deleting; distinguish featured, secondary, collaborations, experiments, and real status.
- Sections 4, 6, 8, 10: Spanish UI copy and exact proposed copy for hero, Enfoque (`El software empieza antes del código.`), Sobre mí (self-taught, software engineering/architecture/quality/full stack, product/resolution focus, real projects/collaborations, no exaggerated seniority), and the two contact paths. Referenced UI strings must stay in Spanish.
- Section 5: four recommended featured projects in substance are Museo, Suárez Vóley Club management system (`Assistance System SVC` in data), SENADE automation (`Bot de consulta de carnés SENade`), and QRLY. Phase 2 (cards/case-study template) must not start yet.
- Section 7: trajectory must have verified dates, chronological clarity, honest participation categories, and not present self-taught learning or in-development work as formal employment/finished product.
- Section 9: no unexplained technology, no false project-technology attribution, distinguish current vs previous tools, no progress bars/arbitrary percentages, no logos as substitute for evidence; technologies should also appear with context in case studies.
- Section 10.3: email must not depend exclusively on Gmail; verify email, LinkedIn, GitHub and all project links.
- Section 11: dark/minimal/editorial/technological/professional identity; hierarchy value proposition → featured projects → results/evidence → approach → trajectory → personal info → contact; animations must be limited and respect `prefers-reduced-motion`; responsive checks for hero, nav, project cards, images, timeline, contact on mobile/tablet/desktop (adapt composition, not just shrink width); accessibility contrast, focus, keyboard, semantics, alt text, heading hierarchy, distinguishable buttons/links.
- Section 12: SEO title/description already in `index.html`; canonical/sitemap/robots are absent; performance requires image optimization/modern formats/lazy loading outside first viewport/reduced JS/CLS/font optimization. Technical maintenance says inspect first, do not change stack or add unnecessary deps, do not rebuild working components.
- Section 14 Fase 0 expected result: technical diagnosis and change plan. Section 14 Fase 1 expected result: a page with coherent professional narrative. Section 17 requires the audit first, then Phase 1 implemented and visually validated before advancing; report modified files/decisions; never finish a component without verifying it works.
- Section 15 acceptance criteria relevant now: first-seconds clarity, software-engineering orientation, Product Thinking as philosophy, clear problem types, no exaggerated claims; 3–4 featured projects; valid contact/email/social links; no critical console/errors, no broken links/nav, metadata, reduced motion. Project case-study depth, real screenshots, and grounded metrics remain later-phase checks.
- Section 16 restrictions: no from-scratch rewrite without justification, no stack change, no unnecessary dependencies, no invented metrics/testimonials/clients, no attributing team work individually, no in-development work as finished, no deleting projects without justification, no generic template copy, no animation over content/performance, no technology as decoration, no "Product Engineer" as consolidated role, no information overload.
- `PRODUCT.md`: Spanish public portfolio, audiences recruiters + prospective freelance clients, real work/project links, factual links, accessibility/responsive/reduced-motion expectations, preserve portrait/favicon assets, Vercel static build. Its stale stack/contact/asset statements must be reconciled with the chosen Phase 1 state.

### Confirmed factual conflict to resolve, not invent

The SENADE automation result is inconsistent across sources: `SDD/change.md` section 5.2 C says `aproximadamente cinco horas` became `unos dos minutos`; `client/frontend/src/projects.js` says `de alrededor de cinco horas a unos 20 minutos`; working `App.jsx` timeline also says `de 5 horas a ~20 minutos`. Do not propagate either metric until the owner confirms the real number and measurement context.

## Affected Areas

- `client/frontend/src/App.jsx` — hero, nav, section hierarchy, featured/secondary grouping, Enfoque, timeline, Sobre mí/stack, dual contact, channels.
- `client/frontend/src/hero-editorial.css` — hero/header visual system and responsive rules; interacts with legacy CSS.
- `client/frontend/src/styles.css` — legacy minified rules plus appended Phase 1 CSS; needs conflict cleanup/dead selector removal and responsive verification.
- `client/frontend/src/main.jsx` — CSS import graph; `brutalist.css` import already removed.
- `client/frontend/index.html` — metadata already updated; canonical/sitemap/robots/OG validation later.
- `client/frontend/src/projects.js` — project data, featured selection source, statuses/links/facts; hardcoded featured names currently live in `App.jsx`.
- `client/frontend/src/components/Folder.jsx` — project details panel (Phase 1 organization; avoid expanding into Phase 2 case-study template).
- `client/frontend/src/components/FolderMotion.jsx` — dead/unreferenced component candidate for removal after approval.
- `client/frontend/src/components/Lanyard.jsx` + `LanyardMotion.jsx` — hero portrait 3D effect; performance/reduced-motion/accessibility validation.
- `client/frontend/src/components/LogoLoop.jsx` + `LogoLoopMotion.jsx` — tech marquee; prominence/performance/network validation.
- `client/frontend/src/components/FluxLines.jsx` + `FluxLinesMotion.jsx` — background effect; reduced-motion already gated.
- `client/frontend/src/components/LogoLoopMotion.jsx` — heavy motion component; verify reduced-motion behavior in browser.
- `client/frontend/src/brutalist.css` — dead legacy stylesheet (no longer imported).
- `client/frontend/styles.css` — dead root-level legacy stylesheet (not the file imported by `main.jsx`).
- `client/frontend/tests/projects.test.js` — existing data tests; add validation only as appropriate for Phase 1 behavior.
- `client/frontend/package.json` — scripts/deps; no new dependency needed unless justified (Playwright already present).
- `PRODUCT.md` — stale stack/contact/asset paths; reconcile after owner decisions.
- `SDD/change.md` — source-of-truth spec (read-only for this exploration).
- `openspec/config.yaml` — SDD context/rules (untracked).
- `openspec/changes/portfolio-phase-0-1-foundation/exploration.md` — this Phase 0/1 investigation artifact; future proposal/design/tasks/verify artifacts belong in the same change folder.
- `client/backend/**` (12 deleted tracked files) — deletion decision and whether contact endpoint is permanently retired or restored.
- `CV_Nicolas_Pereira_AnalistaProgramador.pdf` — deleted tracked CV; CV/profile link decision for hero/contact.
- `.gitignore`, `.concord/cloud-agents/**`, `SDD/`, `openspec/` — workspace/artifact hygiene and commit-scope decisions.
- `client/frontend/components.json` and `client/frontend/jsconfig.json` — probable unused config scaffolding; confirm before cleanup.

## Approaches

1. **Stabilize the working tree, complete Phase 0, then finish and validate Phase 1 in small slices** — Keep the uncommitted Phase 1 work as the basis, first persist the Phase 0 audit/plan and record decisions for backend/CV/dead files, then fix Phase 1 gaps (contact email path, CV/profile link decision, CSS conflict/dead-code cleanup, featured-selection data, responsive/a11y/visual checks) without starting Phase 2 case-study redesign.
   - Pros: Preserves already-authored Phase 1 copy/structure; avoids rework; keeps scope auditable; lets us discard only the risky/out-of-phase parts; tests remain green.
   - Cons: Requires careful review of a large mixed working tree and disciplined commit slicing; must untangle legacy CSS and Phase 2-leaning card styles.
   - Effort: Medium.

2. **Reset uncommitted tracked changes and rebuild Phase 0 → Phase 1 cleanly from HEAD** — Discard the current working-tree rewrite (after archiving a patch/diff for reference), run Phase 0 audit, then implement Phase 1 from a clean HEAD.
   - Pros: Clean git history and review units; eliminates mixed deletions and accidental scope; guarantees Phase 1 is intentional.
   - Cons: Throws away substantial working Phase 1 copy/layout; higher implementation effort; risks losing useful fixes; still needs visual validation.
   - Effort: High.

3. **Accept the working tree as Phase 1 and only document/validate it** — Treat current `App.jsx`/CSS as done, write the audit/plan, run visual checks, and defer gaps to later phases.
   - Pros: Fastest path; minimal additional edits.
   - Cons: Leaves Gmail-only contact (violates SDD 10.3), unresolved CV deletion, dead CSS/files, CSS cascade conflicts, hardcoded featured names, unverified responsive behavior, stale `PRODUCT.md`, and mixed deletions; not recommended.
   - Effort: Low (but poor quality/risk profile).

## Recommendation

Choose **Approach 1**. Recommended sequence for subsequent phases (no implementation in this explore phase):

1. **Complete Phase 0 deliverable first** — Use this exploration as the baseline technical diagnosis; produce a persisted Phase 0 audit/plan artifact through the SDD flow (proposal/design/tasks as appropriate for this change) that records: stack, structure, components, visual system, responsive/cascade problems, link inventory, features to preserve, risks, phased plan, and explicit decisions for `client/backend/**`, `CV_Nicolas_Pereira_AnalistaProgramador.pdf`, dead CSS/components, and untracked artifacts.
2. **Phase 1 gaps to close, in order**:
   - Decide and implement the non-Gmail-exclusive contact path (for example `mailto:` as the primary valid email link with Gmail/WhatsApp as optional secondary channels, or explicitly justify restoring a minimal contact endpoint). Keep the two SDD contact-path cards and exact Spanish copy; verify all links.
   - Decide CV/profile handling: either supply an updated CV asset and add the discreet link required by SDD 4.2/13, or confirm deletion and omit the CV link; never invent one.
   - Clean CSS: remove or quarantine dead `src/brutalist.css`, root `client/frontend/styles.css`, and unused legacy selectors/rules; consolidate Phase 1 CSS so cascade order is predictable; verify mobile/tablet/desktop and reduced motion in the built app.
   - Move featured/secondary classification out of hardcoded names in `App.jsx` into explicit data/config if feasible, while keeping the four SDD-recommended featured projects and inventory intact.
   - Reduce residual technologies prominence: decide whether the LogoLoop marquee stays as a secondary compact element or should be removed/replaced by the grouped list; align list content with factual SDD section 9 rules without starting Phase 2 case studies.
   - Do **not** start Phase 2 work: do not build case-study templates, elaborate card redesigns, or add evidence/screenshots content beyond what Phase 1 organization needs. Treat the working tree's card-grid/screenshot styling as in-scope only if it is required for Phase 1 organization; otherwise defer or minimize it.
   - Update `PRODUCT.md` only as an explicit approved documentation change to match the chosen contact/asset/stack reality.
3. **Validate visibly before advancing** — Run `cd client/frontend && npm test` and `cd client/frontend && npm run build`, then inspect rendered pages (or Playwright if set up) at mobile (~375px), tablet (~768px), desktop (~1440px), with reduced-motion enabled, checking hero, nav/menu, anchors, project groups, contact cards, external links, console errors, focus/keyboard, and heading semantics. Record screenshots/checks in the change folder.
4. **Keep review units small** — Split commits/PRs by Phase 0 audit/docs, Phase 1 structure/copy, contact/CV decision, and CSS cleanup/validation; the current tracked diff already exceeds the 400-line review budget and delivery strategy is `ask-on-risk`, so confirm chained/stacked slicing before apply.

## Risks

- **Pre-existing uncommitted Phase 1 work with mixed scope** — `main` has uncommitted modifications across app/CSS/HTML plus deletions and untracked artifacts. Applying more changes on top without a baseline decision risks accidental loss, unclear review diffs, and scope creep; tracked diff is already ~1,013 insertions / 515 deletions.
- **Mixed deletions need product decisions** — Deleting all `client/backend/**` (NestJS + Resend contact API) contradicts `PRODUCT.md`'s stated capability and removes the only contact form endpoint. Deleting the CV PDF contradicts any expectation of a CV download and leaves no CV asset, while SDD asks for a discreet profile/CV link if an updated CV exists. Neither may be silently substituted with invented behavior.
- **Contact requirement violation** — Current working tree uses Gmail compose exclusively for email CTAs and channels; SDD 10.3 says email must be a valid contact link and not depend exclusively on Gmail. WhatsApp is added but does not satisfy the email requirement.
- **CSS cascade/maintenance risk** — Legacy minified rules remain in `src/styles.css` before appended Phase 1 rules; removed-markup selectors still exist, `hero-editorial.css` and `styles.css` have different import sites, and dead stylesheets/components remain (`brutalist.css`, root `styles.css`, `FolderMotion.jsx`). This can produce responsive/visual regressions that static inspection cannot confirm.
- **Phase 2 scope bleed** — Working tree already includes card-grid, thumbnail, and detail-panel restyling (arguably Phase 2 "rediseñar tarjetas"). Continuing without boundary control risks prematurely committing Phase 2 design before Phase 1 validation and before case-study requirements are addressed.
- **Unvalidated visual/accessibility/performance behavior** — No browser/console/responsive/a11y evidence exists. The hero and background use heavy Three.js/ReactBits motion components, external simple-icons CDN fetches in `LogoLoop`, and Google Fonts; reduced-motion code paths exist but need runtime verification. Mobile nav lacks Escape/outside-click handling.
- **Factual data inconsistency** — SENADE result appears as `~20 minutos` in app data and timeline versus `unos dos minutos` in SDD section 5.2 C; timeline dates/status wording also need owner verification before Phase 3 content. Never resolve by guessing.
- **Stale `PRODUCT.md`** — It describes a NestJS/Resend contact API and asset paths (`client/frontend/assets/...`) that do not match the current working tree (`public/assets/...`, backend deleted). Downstream phases must not treat it as accurate without reconciling it against `SDD/change.md` and the chosen decisions.
- **Untracked artifact hygiene** — `SDD/change.md` and `openspec/config.yaml` are untracked; `.concord/` agent drain files are untracked and not ignored; `.gitignore` only adds `.atl/`. Commit/ignore scopes must be decided so SDD artifacts are persisted intentionally without leaking local agent files.

## Ready for Proposal

Yes — Phase 0 and Phase 1 are **not formally complete**: Phase 0 has no persisted audit/plan artifact, and Phase 1 exists mostly as an uncommitted, partially complete working-tree implementation with specific gaps (non-Gmail email contact, CV/profile decision, CSS/dead-file cleanup, technologies taxonomy/marquee decision, responsive/visual validation). Recommend proceeding to the proposal/design/tasks flow for this change with Phase 1 completion and validation, explicitly excluding Phase 2 case-study redesign.

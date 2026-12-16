# Design: Portfolio Phase 0–1 Foundation

## Technical Approach

Stabilize the uncommitted Phase 1 tree; no reset, no rebuild. Ownership: `src/projects.js` owns content and tiers, `App.jsx` owns structure/interaction, `hero-editorial.css` owns header/hero, `styles.css` is the single global entry. Phase 2 card work is frozen.

## Architecture Decisions

| # | Decision | Choice | Rejected | Rationale |
|---|---|---|---|---|
| D1 | CSS order | `styles.css` is the only global import (`main.jsx`): `@import "tailwindcss";` then `@import "./hero-editorial.css";`; drop `App.jsx`'s import | Two JS imports; `@layer` | Order follows module traversal today, not intent; one entry makes dev/prod identical. |
| D2 | Featured tier | Numeric `featuredRank` on four records (Museo 1, SVC 2, SENade 3, QRLY 4); `projects.js` exports `featuredProjects` (numeric filter, rank sort) and `secondaryProjects` | `featured: true`; name list | One field carries membership and order; preserves SDD 5.2 order. |
| D3 | Email | `mailto:nicolas.psilvera@gmail.com?subject=Contacto%20desde%20el%20portfolio` primary on the path-1 CTA and channel row; Gmail only as path-2 secondary | Gmail-only; backend restore | SDD 10.3 forbids Gmail-only; backend stays deleted. |
| D4 | Mobile menu | `navRef` + `menuToggleRef`; one `useEffect` on `menuOpen` handling Escape and outside `pointerdown`, both closing and focusing the toggle | Overlay handlers; focus trap | No new markup; listeners live only while open. |
| D5 | Nav set | Add `Inicio` → `#inicio` first | Wordmark-only | Spec requires the header to expose Inicio. |
| D6 | Reduced motion | No new hook; `LanyardMotion` (`breeze:0`) and `FluxLines` already gate | New media-query gate | Working components stay untouched (SDD 12.3). |
| D7 | Dead assets | Delete code/styles/config proven unreferenced; retain unreferenced images | Delete all unused images | May be Phase 2 evidence; deletion needs approval. |
| D8 | Phase 2 boundary | Keep card-grid/screenshot CSS and `ProjectFolder` markup; no redesign | Removing grid; redesigning cards | Grid carries the featured/secondary hierarchy. |

## Data Flow

    projects.js (9, 4 ranked) → featuredProjects → ProjectFolder → Folder.jsx
                              → secondaryProjects → ProjectFolder (.is-secondary)

## File Changes

| File | Action | Description |
|---|---|---|
| `src/projects.js` | Modify | Add `featuredRank` ×4; export `featuredProjects`, `secondaryProjects` |
| `src/App.jsx` | Modify | Drop `FEATURED_NAMES`, `tech`, `StackMarquee`, LogoLoop; import tiers; URL constants; `mailto` primary; hero LinkedIn link; nav `Inicio` + refs/effect; `rel="noopener noreferrer"` |
| `src/styles.css` | Modify | Single entry with hero `@import`; sectioned reorg; dead selectors removed; `--header-h` + `scroll-padding-top`; focus/reduced-motion block |
| `src/hero-editorial.css` | Modify | Delete local `:root` (alias `--hero-*` to `--ink/--paper/--muted/--line/--violet`); header heights use `var(--header-h)` |
| `tests/projects.test.js` | Modify | Add tier tests (below) |
| `.gitignore` | Modify | Add `.concord/`; drop CV filename line |
| `PRODUCT.md` | Modify | Reconcile |
| `brutalist.css`, root `styles.css`, `FolderMotion.jsx`, `LogoLoop.jsx`, `LogoLoopMotion.jsx`, `components.json`, `jsconfig.json` | Delete | All unimported or unreferenced; shadcn scaffolding inert |
| `validation.md`, `evidence/` | Create | Gates and captures |

Dead selectors (no JSX usage): `hero-index,hero-layout,hero-copy,hero-intro,hero-footnote,portrait-label,orbit-note,scroll-cue(+nudge),principles,stack-section,stack-heading,logo-loop*,logo-loop-slot,stack-loading,logo-item,tech-logo-name,folder-visual,folder-shape,folder-label,folder-spark,folder-details,folder-loading,project-tags,portfolio-folder,folder-project-*,contact-layout,contact-form,form-row,form-status,sr-only,contact-cta,contact-email,contact-note,flux-canvas,lanyard-static`. Shared lists keep live members only.

`PRODUCT.md` (impeccable contract, schema header kept): stack → React 19 + Vite 7 + Tailwind v4, JSX/ESM, static Vercel build; contact → `mailto:` plus LinkedIn/GitHub/WhatsApp, no form or API; assets → `public/assets/…`; commitments → drop LogoLoop, keep Lanyard/FluxLines/Folder; evidence → data in `src/projects.js`, all nine projects have repositories, SENADE duration pending owner confirmation; name `SDD/change.md` as governing source.

## Interfaces / Contracts

```js
{ name, index, group, type, description, detail, objective?, contribution?,
  stack: string[], url?, repo?, status?, image?, images?, featuredRank?: 1|2|3|4 }
export const featuredProjects;   // rank asc, length 4
export const secondaryProjects;  // length 5
export const getProjectsByGroup; // unchanged
```

## Testing Strategy

| Layer | What | Approach |
|---|---|---|
| Unit | Featured order = [Museo, Assistance System SVC, SENade, QRLY]; ranks `[1,2,3,4]`; partition of all 9, no overlap; `getProjectsByGroup` still 3/5/1 | `node:test` |
| Unit | Existing 6 tests green, unchanged | `npm test` |
| Integration | Built CSS order, no simple-icons requests, no console errors | `npm run build` + `preview` |

Gates: tests; build; preview at 375/768/1440; reduced motion; keyboard/focus/headings, console, external links — recorded in `validation.md` with `evidence/` captures.

Forecast for sdd-tasks: `Decision needed before apply: Yes` · `Chained PRs recommended: Yes` · `400-line budget risk: High`. Units: audit/docs; cascade + dead CSS; contact/hero links; marquee + featured data + tests; nav a11y; evidence. Deletion-heavy units (≈3,360 lines) need `size:exception` or separate mechanical PRs.

## Threat Matrix

N/A — no routing, shell, subprocess, VCS, or process integration.

## Migration / Rollout

No migration. Branch `feat/phase-0-1-foundation` after tagging `backup/phase-1-wip` and exporting `git diff > phase1-wip.patch`.

## Open Questions

- [ ] SENADE duration (`~2 min` vs `~20 min`) — owner confirmation required; omit until then.
- [ ] Approval to delete unreferenced images (`assistance-system.jpg`, `museo-ezequiel-zamora.jpg`, `qrly-album.jpg`, root `akumiPersonaje.png`); retained by default.

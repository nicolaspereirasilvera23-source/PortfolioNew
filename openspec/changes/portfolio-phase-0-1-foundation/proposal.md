# Proposal: Portfolio Phase 0–1 Foundation

## Intent

Phase 0 has no persisted diagnosis; Phase 1 is an uncommitted attempt violating SDD 10.3 (Gmail-only email), 9.2 (marquee), 4.2 (no profile link), 17 (no validation). Finish both on existing work; no rebuild.

## Scope

### In Scope
- Persist Phase 0 audit/plan (`phase-0-audit.md`, SDD 17).
- Hero: LinkedIn profile link; CV stays deleted.
- Contact: `mailto:` primary, Gmail/WhatsApp secondary; backend stays deleted.
- Sobre mí: drop the LogoLoop marquee; keep grouped lists.
- Projects: featured selection moves from `FEATURED_NAMES` into `projects.js`.
- Nav: Escape/outside-click close, focus return, anchors.
- Remove dead assets, consolidate cascade, reconcile `PRODUCT.md`, artifact hygiene.
- Record responsive/a11y/reduced-motion evidence (375/768/1440).

### Out of Scope
- Phase 2 cards/case studies; Phase 3+ content, canonical/sitemap, performance.
- Backend restore, CMS, new dependencies, CV download, invented metrics.

## Capabilities

### New Capabilities
`phase-0-audit` (diagnosis, risks, plan), `portfolio-foundation-hygiene` (dead assets, cascade, repo hygiene), `portfolio-navigation` (nav, mobile menu, anchors), `portfolio-hero-positioning` (proposition, CTAs, profile link), `portfolio-projects-overview` (data-driven tiers), `portfolio-technology-presentation` (grouped lists, no marquee), `portfolio-contact-paths` (two paths, non-Gmail email), `portfolio-validation-baseline` (responsive/a11y evidence).

### Modified Capabilities
None — `openspec/specs/` is empty.

## Approach

Slices: docs/hygiene → adopt existing UI as the Phase 1 baseline → close gaps (mailto, profile link, marquee, featured data, nav a11y, cascade). Gate each on `npm test`, `npm run build`, browser checks. SENADE's metric stays flagged for owner verification.

## Decisions

Keep working tree (no reset); `mailto:` primary with Gmail/WhatsApp secondary; backend deleted; LinkedIn profile link, no CV download; marquee removed; SENADE metric flagged.

## Affected Areas

`src/App.jsx` (links, mailto, marquee, featured, nav), `src/projects.js` (featured flag), `src/styles.css` + `hero-editorial.css` (cascade), removed `LogoLoop*.jsx`/`FolderMotion.jsx`/`brutalist.css`/root `styles.css`, modified `PRODUCT.md`/`.gitignore`, new `phase-0-audit.md`.

## Risks

| Risk | Likelihood | Mitigation |
|---|---|---|
| 1,528-line baseline over budget | High | `size:exception` or stacked slices |
| CSS cleanup regresses layout | Med | Three-width screenshots |
| Removals break imports | Low | Import grep; build gate |
| Phase 2 bleed | Med | Enforced scope |

## Rollback Plan

Branch `feat/phase-0-1-foundation`; create `backup/phase-1-wip` and export a patch first. Each slice reverts independently; docs and deletions are git-recoverable.

## Dependencies

Node/npm in `client/frontend` (Playwright present); owner confirmation of the SENADE metric.

## Success Criteria

- [ ] `phase-0-audit.md` covers SDD 17.
- [ ] `mailto:` email; all external links verified.
- [ ] Marquee gone; four featured projects, data-driven.
- [ ] Dead assets removed; test and build pass.
- [ ] Validation evidence recorded; no Phase 2 work.

## Delivery Slicing

Diff: 1,013/515 lines, ~3.8× budget. Feature branch, chained PRs: audit/docs, baseline UI (atomic JSX+CSS; needs `size:exception` or three stacked PRs), mailto/profile link, marquee + featured data, nav a11y + CSS cleanup, validation evidence.

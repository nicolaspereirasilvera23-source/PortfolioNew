# Portfolio Foundation Hygiene Specification

## Purpose

Remove dead assets and the unpredictable CSS cascade inherited from the pre-Phase-1 implementation, and reconcile repository documentation and ignore rules, without changing the visual identity or the stack (SDD 3.1, 12.3, 16).

## Requirements

### Requirement: Dead Asset Removal

The repository MUST NOT retain unreferenced stylesheets, components, or legacy selectors for removed markup. At minimum: `client/frontend/src/brutalist.css`, the root-level `client/frontend/styles.css`, and `client/frontend/src/components/FolderMotion.jsx`.

#### Scenario: Removed files have no importers

- GIVEN the removal is complete
- WHEN the source tree is searched for imports and CSS `@import` statements referencing the removed paths
- THEN no reference remains
- AND `npm run build` succeeds

#### Scenario: Suspected scaffolding is confirmed before deletion

- GIVEN `components.json` and `jsconfig.json` appear unused
- WHEN their removal is proposed
- THEN each is verified unreferenced first
- AND any retained file carries a stated reason

### Requirement: Predictable Cascade

The global stylesheet import order MUST be deterministic and identical between development and production builds, so Phase 1 rules are not silently overridden by legacy minified rules.

#### Scenario: Cascade verified in the built output

- GIVEN a production build
- WHEN hero, projects, technology block, and contact are inspected at 375, 768, and 1440 px
- THEN each rendered style matches its intended Phase 1 definition
- AND the effective import order matches the documented order

### Requirement: Repository Hygiene

Local agent artifacts and SDD sources MUST have an explicit tracked or ignored status, and `.concord/cloud-agents/**` MUST NOT be committed accidentally.

#### Scenario: Ignore rules cover local artifacts

- GIVEN the updated `.gitignore`
- WHEN `git status` runs after local agent activity
- THEN `.concord/` and comparable local-only artifacts are not listed as untracked
- AND `SDD/change.md` and `openspec/` have a deliberate tracked status

### Requirement: PRODUCT.md Reconciliation

`PRODUCT.md` MUST describe the stack, contact mechanism, and asset paths actually shipped, and MUST NOT claim a backend contact API.

#### Scenario: Stale claims removed

- GIVEN the reconciled `PRODUCT.md`
- WHEN it is searched for "NestJS", "Resend", and `client/frontend/assets/`
- THEN no such current-capability claim remains
- AND it references `public/assets/` and the shipped email link path

### Requirement: No Stack or Dependency Expansion

The change MUST NOT add runtime dependencies, change the build tooling, or restore a backend unless separately approved.

#### Scenario: Dependency set unchanged

- GIVEN `client/frontend/package.json` before and after the change
- WHEN the dependency lists are compared
- THEN no runtime dependency was added
- AND `client/backend/**` remains absent

## Out of Scope

Visual redesign, new components, and any Phase 2 or later work.

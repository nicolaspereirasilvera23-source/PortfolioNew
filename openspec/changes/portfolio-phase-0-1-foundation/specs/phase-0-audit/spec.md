# Phase 0 Audit Specification

## Purpose

Require a persisted Phase 0 technical diagnosis and change plan (SDD 14 Fase 0, SDD 17) for the existing portfolio. This capability produces documentation only; it changes no application behavior.

## Requirements

### Requirement: Persisted Audit Artifact

The change MUST include a persisted audit document covering: current stack, folder structure, main components, visual system, detected problems, existing functionality to preserve, implementation risks, and the phased execution plan.

#### Scenario: Audit artifact is complete

- GIVEN the change `portfolio-phase-0-1-foundation`
- WHEN the audit artifact is inspected
- THEN it contains a section for each of the eight SDD 17 headings
- AND every section records findings about this repository rather than generic guidance

#### Scenario: Missing audit blocks Phase 1 closure

- GIVEN no persisted audit artifact exists
- WHEN Phase 1 completion is evaluated
- THEN the change MUST be reported incomplete
- AND the missing artifact MUST be named explicitly

### Requirement: Recorded Decisions

The audit MUST record the approved decisions: keep the uncommitted working tree without reset, `mailto:` as the primary email path, `client/backend/**` stays deleted, LinkedIn profile link without CV download, LogoLoop marquee removal, and featured-project classification moved into project data.

#### Scenario: Decisions are traceable

- GIVEN the audit artifact
- WHEN a reviewer searches for the backend, CV, contact, marquee, and featured-selection decisions
- THEN each decision is stated with its rationale
- AND no rejected alternative is presented as still open

### Requirement: Unresolved Fact Flagging

The audit MUST flag the SENADE result conflict (`unos dos minutos` in SDD 5.2 C versus `unos 20 minutos` in project data and timeline) as pending owner verification, and MUST NOT select or invent a value.

#### Scenario: Conflict surfaced, not resolved

- GIVEN both candidate durations exist in repository sources
- WHEN the audit addresses the SENADE metric
- THEN it names both values and their sources
- AND it marks the value as awaiting owner confirmation
- AND no single value is declared authoritative

### Requirement: Source-of-Truth Precedence

The audit MUST treat `SDD/change.md` as authoritative over the stale `PRODUCT.md` and MUST record which `PRODUCT.md` statements are obsolete.

#### Scenario: PRODUCT.md drift documented

- GIVEN `PRODUCT.md` still describes a NestJS/Resend contact API and `client/frontend/assets/...` paths
- WHEN the audit reconciles documentation
- THEN each obsolete statement is listed against the current reality
- AND `SDD/change.md` is cited as the governing source

## Out of Scope

Application code changes, Phase 2 case studies, and canonical/sitemap/performance work.

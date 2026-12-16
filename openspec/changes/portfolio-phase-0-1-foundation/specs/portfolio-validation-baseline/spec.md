# Portfolio Validation Baseline Specification

## Purpose

Produce recorded evidence that the Phase 1 site tests, builds, and behaves correctly across viewports, motion preferences, keyboard use, and links (SDD 11.3–11.5, 14 Fase 1, 15, 17).

## Requirements

### Requirement: Test and Build Gates

The change MUST pass `cd client/frontend && npm test` and `cd client/frontend && npm run build`, and both outcomes MUST be recorded.

#### Scenario: Gates pass

- GIVEN the completed change
- WHEN the test and build commands run
- THEN both exit successfully
- AND their outcomes are recorded in the change validation evidence

#### Scenario: Failing gate blocks completion

- GIVEN a failing test or build
- WHEN Phase 1 completion is evaluated
- THEN the change is reported incomplete with the failing command named

### Requirement: Responsive Evidence

Validation MUST include evidence at 375, 768, and 1440 px for the hero, navigation, project tiers, timeline, and contact section.

#### Scenario: Three-width coverage

- GIVEN the captured evidence
- WHEN each required section is reviewed at the three widths
- THEN every section is legible and usable
- AND no horizontal scrolling or clipped content appears

### Requirement: Reduced Motion Behavior

With `prefers-reduced-motion: reduce`, continuous and entrance animations MUST stop while all content stays readable.

#### Scenario: Motion suppressed

- GIVEN a browser session with reduced motion enabled
- WHEN the page loads and scrolls
- THEN background and portrait motion effects are static or absent
- AND hero copy, project tiers, and contact remain fully readable

### Requirement: Accessibility Baseline

The page MUST expose visible focus states, keyboard-operable navigation, a single `<h1>` with ordered heading levels, alt text on meaningful images, and no critical console errors.

#### Scenario: Keyboard and semantics audit

- GIVEN the rendered page
- WHEN keyboard navigation and the heading outline are inspected
- THEN focus is visible on every interactive element
- AND heading levels descend without skips
- AND no critical console error is emitted

### Requirement: Link Validation

All external links (email, LinkedIn, GitHub, project demos and repositories) MUST be verified and their results recorded.

#### Scenario: Link report produced

- GIVEN the validation evidence
- WHEN external links are checked
- THEN each link has a recorded result
- AND broken or unreachable links are fixed or explicitly reported

### Requirement: Scope Guard

Validation MUST confirm that no later-phase work or invented data was delivered.

#### Scenario: Scope audit

- GIVEN the change diff and the rendered site
- WHEN scope is reviewed
- THEN no case-study template, evidence gallery, canonical, sitemap, or performance work is present
- AND no metric, testimonial, or client claim was invented

## Out of Scope

Automated E2E suites, coverage thresholds, Lighthouse scoring, and production deployment.

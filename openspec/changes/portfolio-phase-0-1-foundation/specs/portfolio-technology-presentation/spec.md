# Portfolio Technology Presentation Specification

## Purpose

Reduce technology prominence to a compact, factual block inside Sobre mí and remove the logo marquee (SDD 9.1, 9.2, 11.2).

## Requirements

### Requirement: Marquee Removal

The LogoLoop technology marquee MUST NOT render anywhere on the page.

#### Scenario: No marquee in the DOM

- GIVEN the rendered page
- WHEN the DOM is inspected for the marquee container and its logo track
- THEN no marquee element or duplicated logo track exists
- AND the `LogoLoop` component is removed or unreferenced

#### Scenario: No external logo requests

- GIVEN a production build loaded in a browser
- WHEN network requests are inspected
- THEN the page issues no `simple-icons` CDN requests

### Requirement: Compact Grouped Presentation

Technologies MUST appear as compact grouped lists inside the Sobre mí section, not as a standalone top-level section, and MUST use a small number of factual groups.

#### Scenario: Grouped lists live in Sobre mí

- GIVEN the rendered page
- WHEN the technology block is located
- THEN it sits within the Sobre mí section
- AND it presents grouped lists (for example Backend, Frontend, Databases, Quality, Infrastructure) without a ticker

### Requirement: No Decorative Skill Signals

The technology block MUST NOT contain progress bars, arbitrary percentages, or logos used as a substitute for demonstrable experience.

#### Scenario: No skill meters

- GIVEN the technology block
- WHEN it is inspected for meters or numeric proficiency
- THEN no progress element or percentage is present

### Requirement: Factual Attribution

Listed technologies MUST be ones the owner can explain, MUST NOT be attributed to projects where they were not used, and full taxonomy refinement MUST remain outside Phase 1.

#### Scenario: No false project attribution

- GIVEN a technology listed in the block
- WHEN its project attributions are compared with project data
- THEN every attribution matches the recorded project stack
- AND a technology absent from a project's data is not attributed to that project

#### Scenario: Phase 3 taxonomy deferred

- GIVEN the change diff
- WHEN technology content changes are reviewed
- THEN changes are limited to removing the marquee and keeping the existing grouped lists compact
- AND no complete SDD 9.2 taxonomy rewrite is claimed as delivered

## Out of Scope

Technology case-study context, current-versus-previous tool distinction, and content rewrites owned by Phase 3.

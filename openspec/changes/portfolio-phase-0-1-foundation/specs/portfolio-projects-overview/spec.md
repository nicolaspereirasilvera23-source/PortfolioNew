# Portfolio Projects Overview Specification

## Purpose

Organize the existing project inventory into featured and secondary tiers, with classification owned by data (SDD 3.3, 5.1, 5.3, 15).

## Requirements

### Requirement: Data-Owned Featured Classification

Featured-project classification MUST live in `src/projects.js` and MUST NOT be hardcoded as a name list in presentation components.

#### Scenario: No hardcoded selection in App.jsx

- GIVEN the source after the change
- WHEN `src/App.jsx` is searched for the previous `FEATURED_NAMES` list
- THEN no hardcoded project-name selection remains
- AND the rendered featured set derives entirely from project data

### Requirement: Featured Tier Content

The featured tier MUST contain exactly four projects: Museo Casa Pulpería Ezequiel Zamora, Assistance System SVC, Bot de consulta de carnés SENade, and QRLY.

#### Scenario: Four featured projects

- GIVEN the rendered projects section
- WHEN the featured tier is counted
- THEN it contains exactly the four named projects
- AND each shows name, problem-oriented description, category, status, and its demo or repository link when available

### Requirement: Secondary Tier Integrity

All remaining projects MUST stay available in a visually subordinate tier, and no project MUST be removed without a stated justification.

#### Scenario: Inventory preserved

- GIVEN the pre-change inventory
- WHEN the secondary tier is rendered
- THEN Qubik Timer, NEZT, Suárez Vóley landing, LS Acondicionadores, and Telegram Lead Bot appear with lower visual weight
- AND NEZT is described as an initiative or collaboration, not a consolidated product

#### Scenario: Missing links degrade cleanly

- GIVEN a project without a repository link
- WHEN its entry renders
- THEN no repository action is shown
- AND no placeholder or dead URL is rendered

### Requirement: No Unverified Results

Project outcomes MUST come from verified sources; an unconfirmed duration MUST NOT be asserted as measured.

#### Scenario: SENADE duration stays flagged

- GIVEN the SENADE entry
- WHEN its result text is reviewed
- THEN the duration either is absent or carries the owner-confirmed value
- AND the pending verification is traceable in the audit artifact

#### Scenario: Status accuracy

- GIVEN each project entry
- WHEN its status is displayed
- THEN the status matches the project data
- AND in-development work is not labeled as finished

### Requirement: Data Test Coverage

Automated tests MUST cover featured classification and inventory integrity.

#### Scenario: Tests enforce tiers

- GIVEN `cd client/frontend && npm test`
- WHEN the project tests run
- THEN they assert exactly four featured projects with the approved names
- AND they assert every remaining project appears in the secondary tier

### Requirement: Phase 1 Boundary

The projects section MUST NOT introduce case-study pages, screenshot galleries, or card redesigns reserved for Phase 2.

#### Scenario: No Phase 2 artifacts

- GIVEN the change diff
- WHEN project-related additions are reviewed
- THEN no case-study template, routing, or new evidence gallery was added
- AND styling changes are limited to Phase 1 organization needs

## Out of Scope

Case-study template (SDD 5.4), real screenshots, category filters, and result metrics.

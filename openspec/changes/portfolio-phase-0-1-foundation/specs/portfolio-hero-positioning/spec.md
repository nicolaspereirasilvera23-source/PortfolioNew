# Portfolio Hero Positioning Specification

## Purpose

Present the value proposition, positioning identifiers, location, and calls to action within the first seconds (SDD 4.2, 11.2, 15).

## Requirements

### Requirement: Value Proposition Copy

The hero MUST render the Spanish heading `Construyo software con propósito.` as the page's single dominant `<h1>`, together with the approved description, the four identifiers (Software Engineering · Product Thinking · Full Stack Development · Automation), and the location line `Montevideo, Uruguay · Disponible para oportunidades y proyectos.`

#### Scenario: Copy matches the approved text

- GIVEN the rendered hero
- WHEN its text content is read
- THEN the heading, description, four identifiers, and location line match SDD 4.2
- AND exactly one `<h1>` exists on the page

#### Scenario: Product Thinking framed as philosophy

- GIVEN the hero and the Enfoque section
- WHEN positioning language is reviewed
- THEN Product Thinking appears as a working philosophy
- AND no title presents "Product Engineer" as a consolidated role

### Requirement: Hero Calls to Action

The hero MUST provide `Explorar proyectos` as the primary CTA targeting the projects section and `Hablemos` as the secondary CTA targeting the contact section.

#### Scenario: CTAs reach their sections

- GIVEN the hero
- WHEN each CTA is activated
- THEN the projects section and the contact section respectively become the visible target

### Requirement: Discreet Profile Link

The hero MUST include one discreet link to the LinkedIn profile and MUST NOT offer a CV download or reference the deleted CV file.

#### Scenario: Profile link is valid

- GIVEN the hero profile link
- WHEN it is activated
- THEN it opens the owner's LinkedIn profile
- AND the link has an accessible name and `rel="noopener noreferrer"`

#### Scenario: No CV path remains

- GIVEN the repository and the rendered page
- WHEN searched for CV references (`CV_Nicolas_Pereira_AnalistaProgramador.pdf`, `curriculum`, `.pdf` download)
- THEN no link or asset reference remains
- AND no placeholder CV link is introduced

### Requirement: Hero Visual Restraint

The hero message MUST remain the dominant element, MUST NOT use a technology carousel as its primary element, and MUST respect `prefers-reduced-motion`.

#### Scenario: Reduced motion fallback

- GIVEN `prefers-reduced-motion: reduce`
- WHEN the hero renders
- THEN no continuous or entrance animation delays reading
- AND a static portrait representation is shown

#### Scenario: Responsive composition

- GIVEN widths 375, 768, and 1440 px
- WHEN the hero renders
- THEN the composition adapts between stacked and split layouts
- AND no content is clipped or horizontally scrollable

## Out of Scope

Portrait asset replacement, new hero sections, and Phase 2 project presentation.

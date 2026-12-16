# Portfolio Contact Paths Specification

## Purpose

Provide two differentiated, working contact paths with an email channel that does not depend exclusively on Gmail (SDD 10, 15, 16).

## Requirements

### Requirement: Two Contact Paths

The contact section MUST present two cards using the approved Spanish copy: `¿Tenés un proyecto en mente?` with CTA `Hablemos de tu proyecto`, and `¿Buscás incorporar talento?` with CTA `Conocer mi perfil`.

#### Scenario: Copy and CTAs match

- GIVEN the rendered contact section
- WHEN both cards are read
- THEN titles, descriptions, and CTA labels match SDD 10.1 and 10.2
- AND each card is visually distinguishable as a separate path

#### Scenario: Career CTA targets the profile

- GIVEN the `Conocer mi perfil` CTA
- WHEN it is activated
- THEN it opens the LinkedIn profile
- AND it does not attempt a CV download

### Requirement: Non-Gmail-Exclusive Email

The email contact MUST use a `mailto:` link with a syntactically valid address, and email contact MUST NOT depend exclusively on a Gmail compose URL.

#### Scenario: mailto is the primary email action

- GIVEN the email channel entry and the project-path CTA
- WHEN their `href` values are inspected
- THEN at least the primary email action is a `mailto:` link with a valid address
- AND no email action resolves only to a Gmail compose URL

#### Scenario: Secondary channels remain secondary

- GIVEN the Gmail compose and WhatsApp entries
- WHEN they are inspected
- THEN they MAY remain as clearly secondary channels
- AND the WhatsApp target is a valid `wa.me` link with a plausible number

### Requirement: Backend Stays Deleted

`client/backend/**` MUST remain absent, and the site MUST NOT submit contact data to any endpoint.

#### Scenario: No contact API

- GIVEN the repository and the running page
- WHEN contact interactions are exercised
- THEN no network request posts contact data
- AND no backend directory or contact endpoint exists
- AND no contact form is presented as functional

### Requirement: Channel Link Validity

LinkedIn, GitHub, email, and WhatsApp targets MUST be valid and MUST NOT be placeholders.

#### Scenario: Channels verified

- GIVEN the contact channel row
- WHEN each link is resolved
- THEN each returns a non-error response or a documented external restriction
- AND no `href="#"` or placeholder target remains

## Out of Scope

Contact forms, backend restoration, new messaging integrations, and CV downloads.

# Portfolio Navigation Specification

## Purpose

Deliver single-page navigation with working anchors and an accessible mobile menu (SDD 4.1, 11.4, 11.5).

## Requirements

### Requirement: Section Navigation

The header MUST expose Inicio, Proyectos, Enfoque, Trayectoria, Sobre mí, and Contacto, and every navigation target MUST resolve to an existing element identifier.

#### Scenario: All anchors resolve

- GIVEN the rendered page
- WHEN each navigation link is followed
- THEN the viewport scrolls to the matching section
- AND no link targets a missing identifier

#### Scenario: Destination heading remains visible

- GIVEN the sticky header
- WHEN an anchor navigation completes
- THEN the destination heading is fully visible below the header

### Requirement: Accessible Mobile Menu

The mobile menu MUST close on toggle activation, Escape key press, and outside click; `aria-expanded` MUST reflect the open state; and focus MUST return to the toggle after closing.

#### Scenario: Escape closes and restores focus

- GIVEN the mobile menu is open at 375 px
- WHEN the user presses Escape
- THEN the menu closes
- AND `aria-expanded` becomes `false`
- AND focus returns to the menu toggle

#### Scenario: Outside click closes the menu

- GIVEN the mobile menu is open
- WHEN the user activates a point outside the menu panel
- THEN the menu closes
- AND focus returns to the toggle

#### Scenario: Menu link closes the menu

- GIVEN the mobile menu is open
- WHEN a menu link is activated
- THEN the menu closes and the target section becomes visible

#### Scenario: Keyboard operation

- GIVEN keyboard-only navigation
- WHEN the user tabs through the header
- THEN every navigation link and the toggle are reachable in visual order
- AND each exposes a visible focus indicator

### Requirement: Wordmark Home Target

The wordmark MUST navigate to the top of the page (`#inicio`) and MUST remain a single, unambiguous link.

#### Scenario: Wordmark returns to the hero

- GIVEN any scroll position
- WHEN the wordmark is activated
- THEN the hero is displayed at the top of the viewport

## Out of Scope

New routes, nested menus, and section restructuring beyond the approved order.

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React 19 + Vite 7 + Tailwind CSS v4 in JavaScript/JSX (ESM), built as a static site for the existing Vercel hosting. The governing specification is `SDD/change.md`; this file is a derived contract and must not contradict it.

## Users

Primary audiences are recruiters evaluating Nicolás Pereira for software development roles, and prospective freelance clients assessing his work.

## Product Purpose

Present Nicolás Pereira’s software development profile, experience, technical skills, and real projects so visitors can assess his work and contact him.

## Positioning

The portfolio presents a developer who starts from real operational problems and builds maintainable software, backend systems, APIs, automation, and applied AI solutions.

## Operating Context

Visitors browse a public, Spanish-language portfolio from desktop or mobile, review project details and live demos or repositories, then reach out through a `mailto:` email link or a social channel. There is no contact form and no contact API.

## Capabilities and Constraints

- Sections include an introduction, projects, working approach, trajectory, about (with a compact technology list), and contact.
- Project information and outbound links must remain factual and point to the existing demos and repositories.
- Contact uses `mailto:` as the primary email path, plus LinkedIn, GitHub, and WhatsApp. No form, API, or email service is part of the product.
- The hosting target is Vercel and the frontend must produce a static deployable build.
- Accessibility expectations include responsive behavior, usable keyboard navigation, and reduced-motion support for animation.

## Brand Commitments

- The portfolio belongs to Nicolás Pereira, based in Montevideo, Uruguay.
- Existing copy is Spanish and uses a direct, conversational voice.
- Preserve the supplied portrait at `client/frontend/public/assets/yop.jpg` and favicon at `client/frontend/public/assets/favicon.svg`.
- The user explicitly requested Lanyard to present the portrait in a large centered hero, Flux Lines as the site background, and Folder for projects. The technology marquee was dropped.

## Evidence on Hand

- Project data, including featured ranking, lives in `client/frontend/src/projects.js`; presentation lives in `client/frontend/src/App.jsx`.
- The project set includes a collaborative open source project (Qubik Timer), the NEZT startup site, a sports document validation automation (SENade), three freelance deliveries (Museo Ezequiel Zamora, Suárez Vóley, LS Acondicionadores), and three portfolio projects (Telegram Lead Bot, Assistance System, QRLY).
- All nine projects have repository links; live demos are linked where a public demo exists.
- Portrait and favicon assets are available locally. No testimonials or quantitative outcome claims are provided.
- The SENade duration result is inconsistent across sources (`~2 min` vs `~20 min`) and stays unpublished until the owner confirms it.

## Product Principles

- Show real work and preserve its project links.
- Explain the practical problem each project addresses.
- Keep the professional story grounded in the supplied experience.
- Make it easy to explore work and contact Nicolás across screen sizes.

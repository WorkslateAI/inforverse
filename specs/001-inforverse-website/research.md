# Phase 0 Research: INFORVERSE Enterprise Website

## Decision: React, TypeScript, and Vite

**Rationale**: The supplied project brief explicitly prefers React, TypeScript, and Vite, and no
existing application stack exists to preserve.

**Alternatives considered**: A static HTML/CSS implementation would reduce dependencies but would
not provide the requested reusable component structure or robust testing workflow.

## Decision: Tailwind CSS with a small shared design-token layer

**Rationale**: Tailwind supports responsive utility composition, but the brand palette, typography,
and repeated layout patterns should be centralized so the visual system stays consistent.

**Alternatives considered**: Plain CSS modules offer isolation but require more repeated responsive
and brand style definitions.

## Decision: GSAP and Lenis for selected enhancements only

**Rationale**: The references call for restrained editorial motion. GSAP/ScrollTrigger handles
timelines and section transitions, while Lenis adds smooth scrolling only when users permit motion.
Cleanup hooks must remove timelines and triggers.

**Alternatives considered**: CSS-only motion is simpler but would not cover requested pinned or
scroll-driven presentation patterns. Lenis can be omitted if it harms normal navigation.

## Decision: Static architecture and logo presentation; optional lazy Three.js

**Rationale**: The architecture diagram must remain fully readable without motion. A CSS or SVG
diagram is portable and accessible. Three.js is optional and limited to an enhancement, with a
static fallback and WebGL detection.

**Alternatives considered**: A mandatory WebGL globe would add dependency and failure risk without
being required by the specification.

## Decision: Placeholder-first content configuration

**Rationale**: The constitution prohibits fabricated testimonials, partners, KPIs, contact details,
and organization claims. Missing approved values use explicit placeholder labels and testable
configuration objects.

**Alternatives considered**: Omitting sections entirely would reduce the supplied information
architecture; presenting placeholders as facts would violate the constitution.

## Decision: Vitest, React Testing Library, and Playwright

**Rationale**: This stack covers component behavior and real desktop/mobile journeys. Tests will
cover navigation, calls to action, FAQ state, responsive menu behavior, key content, overflow,
reduced motion, and asset/fallback behavior.

**Alternatives considered**: Testing library alone cannot validate real browser navigation;
Playwright alone would be slower for component-level state.

## Decision: No application data store or external API

**Rationale**: The feature is a public marketing experience. Navigation, FAQ, content, and metadata
are static configuration and can be delivered as a static build.

**Alternatives considered**: Adding a CMS or API would create unnecessary operations and is not
required for the initial release.

## Resolved Unknowns

- Canonical URL: use build-time configuration and leave it unset until a verified production URL is
  supplied.
- Contact details: use an explicitly labeled configuration placeholder.
- Verified partner, testimonial, certification, and KPI content: absent; all such sections use
  clearly labeled placeholders.
- Existing application: no source implementation exists, so a new frontend project is appropriate.

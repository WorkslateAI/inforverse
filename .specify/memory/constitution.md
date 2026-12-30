<!--
Sync Impact Report
- Version change: 1.0.0 -> 1.1.0
- Modified principles: I. Verified Brand and Content Integrity (reference authority)
- Modified principles: IV. Test-Driven Quality and Validation (visual evidence)
- Added sections: Reference Fidelity within Delivery Standards
- Removed sections: none
- Follow-up TODOs: Ratification date is unknown; set RATIFICATION_DATE when project
  governance is formally approved.
-->

# INFORVERSE Constitution

## Core Principles

### I. Verified Brand and Content Integrity
All public-facing copy, brand marks, partner relationships, testimonials, certifications,
performance claims, and customer data MUST be sourced from supplied or explicitly approved
project information. The official INFORVERSE logo MUST retain its proportions and colors.
United Carriers reference imagery is permitted only as visual inspiration. Unverified claims,
names, logos, quotations, or metrics MUST NOT be invented; missing approved content MUST use
clearly identified placeholders. These controls preserve trust and prevent misleading
enterprise representations. An explicitly designated INFORVERSE visual reference MUST be treated
as the visual acceptance authority for its scoped feature, not merely as stylistic inspiration.
This does not authorize copying third-party branding or replacing semantic content with a screenshot.

### II. Accessible and Responsive Experience
The application MUST provide a semantic, keyboard-operable experience at 320px and larger
viewports, with visible focus, accessible names, meaningful alternative text, appropriate ARIA,
and WCAG 2.2 AA contrast and interaction behavior. Navigation and controls MUST remain usable
without animation or when reduced motion is requested. Layouts MUST avoid unintended horizontal
overflow across mobile, tablet, laptop, and wide-desktop breakpoints. Accessibility requirements
apply to static fallbacks and animated experiences alike.

### III. Typed Modular Engineering
Implementation MUST use reusable, typed React components and separate content from presentation
where practical. The existing repository conventions and compatible technology stack MUST be
preserved; dependencies MUST be current, mutually compatible, and added only when they provide
clear project value. Anchor navigation, service content, architecture diagrams, and common UI
patterns MUST be implemented consistently and without dead controls or unrelated coupling.

### IV. Test-Driven Quality and Validation
Behavioral changes MUST begin with a focused test that fails before the implementation. Automated
coverage MUST include navigation, CTA behavior, FAQ interaction, responsive navigation, and key
content. Critical desktop and mobile journeys MUST receive Playwright coverage. A change MUST NOT
be accepted while targeted tests fail, the production build fails, or required validation remains
unmeasured. Reference-driven UI changes MUST also include deterministic screenshot comparisons
against the supplied reference at its native dimensions, plus responsive regression coverage.
Passing behavior tests alone MUST NOT be reported as proof of visual fidelity.

### V. Resilient Motion and Performance
GSAP, ScrollTrigger, Lenis, and Three.js MUST be used selectively to support, not control, normal
scrolling or navigation. Reduced-motion preferences MUST provide equivalent usable behavior.
Animation timelines, ScrollTriggers, listeners, observers, frames, and Three.js resources MUST be
cleaned up on unmount, and duplicate instances MUST be prevented across re-renders. Media MUST be
optimized and reserved; below-the-fold assets MUST be lazy-loaded, code MUST be split where useful,
and WebGL-only experiences MUST provide lightweight static fallbacks.

## Delivery Standards

The project MUST implement a coherent single-page information architecture: header and navigation,
cinematic hero, ERP support, enterprise digital asset orchestration, orchestration architecture,
enterprise capabilities, verified credibility content, industry insights, FAQ, contact CTA, and
a premium accessible footer. The supplied brand assets MUST load correctly. Every CTA and anchor
MUST resolve to a valid destination. External links, contact information, and configuration values
MUST NOT be fabricated.

### Reference Fidelity

For feature 003, `specs/003-inforverse-hero/inforverse-hero-banner.webp` is the authoritative
1024 x 530 visual target. The header and hero MUST reproduce its composition, exact visible copy,
headline line breaks, logo placement, typography, midnight-navy background, cyan accents,
illuminated globe geography and network arcs, CTA treatments, centered scroll cue, and angular
bottom transition. A generic wireframe sphere or approximate blue illustration MUST NOT be accepted
as an exact reproduction. Downstream page content MUST remain unchanged.

Copy and controls MUST remain semantic HTML, and the existing approved logo MUST be reused without
redrawing or distortion. Decorative artwork MUST be separate from embedded reference text and
controls. The feature's SVG requirement MUST NOT silently reduce fidelity: if sufficiently faithful
vector artwork is unavailable, contributors MUST report the asset limitation and obtain approval
before changing the artwork medium or relaxing the match. Responsive reflow, accessibility, and
reduced-motion support remain mandatory; any reference deviation needed for them MUST be recorded.

## Quality Gates

Before completion, contributors MUST verify every section and anchor link, logo and reference asset,
keyboard interaction, responsive layout, reduced-motion behavior, WebGL fallback, and absence of
horizontal overflow at supported viewport sizes. Automated tests and production builds MUST pass.
Performance, accessibility, SEO, and best-practice results MUST be reported from measurements rather
than claimed as unsupported targets. Lighthouse 90+ Performance and 95+ Accessibility, Best
Practices, and SEO are desired targets where practical, not substitutes for actual validation.

Reference-driven changes MUST record the comparison viewport, browser, device scale, font state,
reference overlay/difference evidence, numeric visual thresholds, and actual results. Geometry,
copy, artwork detail, and color MUST each be reviewed; a whole-image score MUST NOT hide a missing
or simplified globe. An unresolved asset mismatch or unmeasured comparison blocks visual acceptance.

## Governance

This Constitution supersedes repository conventions that conflict with its non-negotiable rules.
Amendments require a documented proposal, reviewer approval, migration impact review, and a
clear update to this document's version and amendment date. Semantic versioning applies:
MAJOR increments are for incompatible governance or principle removals or redefinitions;
MINOR increments are for new principles or materially expanded guidance; PATCH increments are for
clarifications, wording fixes, or non-semantic refinements.

All pull requests MUST verify compliance with the principles and quality gates. Any exception
requires explicit justification, a documented owner, a limited scope, and a remediation plan.
Constitution changes MUST be validated for remaining placeholder text, ISO 8601 dates, a matching
version line and Sync Impact Report, declarative testable rules, and an unchanged template
structure where applicable.

**Version**: 1.1.0 | **Ratified**: TODO(RATIFICATION_DATE): set when project governance is approved | **Last Amended**: 2026-12-30

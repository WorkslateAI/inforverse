# Implementation Plan: Premium Cinematic INFORVERSE Footer

**Branch**: `002-inforverse-footer` | **Date**: 2026-12-30 | **Spec**: [spec.md](./spec.md)

## Summary

Upgrade the existing site footer to a responsive, light-neutral brand finale with an oversized
halftone INFORVERSE wordmark, minimal utility navigation, and restrained scroll/pointer motion.
Use the already installed React, GSAP/ScrollTrigger, and Three.js dependencies. Keep the semantic
wordmark and links available independently of WebGL; dynamically load the particle renderer only
when the footer approaches the viewport and motion is allowed.

## Technical Context

**Language/Version**: TypeScript 5.8, React 19.1

**Primary Dependencies**: GSAP 3.13 with ScrollTrigger, Three.js 0.188, existing Vite 7 and
Tailwind CSS 4 setup; no additional runtime dependency is planned

**Storage**: None; footer content and verified or placeholder destinations are static
configuration

**Testing**: Vitest and React Testing Library for footer semantics and states; Playwright and
axe-core for desktop/mobile rendering, keyboard interaction, reduced motion, fallback, and
accessibility

**Target Platform**: Existing static React website on modern desktop, tablet, and mobile browsers

**Project Type**: Existing single-project frontend web application

**Performance Goals**: Keep Three.js out of the initial application chunk; cap renderer pixel
ratio; reduce particle density on small screens; stop frame work when the footer is off-screen

**Constraints**: WCAG 2.2 AA; 320px minimum viewport; no horizontal overflow; honor reduced motion;
do not fabricate social destinations or reproduce third-party branding; preserve a visible static
wordmark when WebGL or motion is unavailable

**Scale/Scope**: Replace the inline footer in `src/App.tsx` with isolated footer and particle
components, tune footer styles in `src/styles/index.css`, and add focused unit/browser tests

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Rationale |
|------|--------|-----------|
| Verified brand and content | Pass | Use the supplied INFORVERSE wordmark; the United Carriers reference remains inspiration only; unverified social accounts stay labeled placeholders |
| Accessibility and responsiveness | Pass | Keep accessible text and links in semantic HTML; test reduced motion, focus, contrast, and 320px layouts |
| Typed modular engineering | Pass | Isolate the existing inline footer and particle behavior into typed components without a new application or runtime package |
| Test-first quality | Pass | Add focused footer tests before component changes and browser checks for desktop/mobile acceptance |
| Resilient motion and performance | Pass | Lazy-load the WebGL enhancement, scope/revert GSAP contexts, pause off-screen frames, and dispose observers and GPU resources |

No constitution violations or complexity exceptions are required.

## Project Structure

### Documentation (this feature)

```text
specs/002-inforverse-footer/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── footer-interactions.md
├── checklist/
│   └── requirement.md
├── checklists/
│   └── requirements.md
└── spec.md
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── footer/
│   │   ├── DottedWordmark.tsx
│   │   ├── FooterNavigation.tsx
│   │   ├── FooterSocialLinks.tsx
│   │   └── ParticleTextAnimation.tsx
│   └── layout/
│       └── Footer.tsx
├── test/
│   └── Footer.test.tsx
├── App.tsx
└── styles/
    └── index.css

tests/
└── e2e/
    └── footer.spec.ts
```

**Structure Decision**: The repository already has a single React application and an inline Footer
inside `src/App.tsx`. Extract the footer into `components/layout`, keep its visual subcomponents
under `components/footer`, and have `App.tsx` render the extracted footer. Reuse existing style,
motion preference, test, and browser-test infrastructure.

## Complexity Tracking

No constitution violations or complexity exceptions are required.

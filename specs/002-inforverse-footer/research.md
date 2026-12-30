# Phase 0 Research: Premium Cinematic INFORVERSE Footer

## Decision: Reuse the installed React, GSAP, and Three.js dependencies

**Rationale**: The project already has React 19.1, GSAP 3.13, ScrollTrigger, and Three.js 0.188
installed. The footer can be implemented inside the current single-page app without a new framework,
service, or runtime dependency.

**Alternatives considered**: Replacing the animation stack or creating a separate application would
increase integration and maintenance cost without serving this footer-only feature.

## Decision: Sample the wordmark into one Three.js point geometry

**Rationale**: Build dot positions from a text-glyph mask and render them as a single point field.
Use a per-point reveal order and a small set of uniforms for progressive activation, restrained
wave movement, and pointer displacement. This avoids creating thousands of React DOM nodes.

**Alternatives considered**: Individually rendered HTML dots would cause excessive DOM work. A static
SVG is an appropriate fallback but does not support the requested dynamic particle response.

## Decision: Load the particle enhancement near the footer and pause it off-screen

**Rationale**: Import Three.js only when motion is allowed and the footer approaches the viewport.
Use a responsive particle density, cap device pixel ratio, avoid React state updates per frame, and
stop the animation frame loop while not visible.

**Alternatives considered**: Eagerly creating a WebGL renderer at initial page load increases main
thread and GPU work before the footer is seen.

## Decision: Keep accessible static content independent of the renderer

**Rationale**: The full wordmark remains available as text, while the animated visual layer is
decorative and hidden from assistive technology. Reduced motion, unsupported WebGL, or initialization
failure leave the static wordmark and navigation usable.

**Alternatives considered**: Making the canvas the only source of the brand text would make the
footer inaccessible and brittle on unsupported devices.

## Decision: Use a locally scoped GSAP context for the wordmark reveal

**Rationale**: The project already uses GSAP contexts. Scope the ScrollTrigger and staggered
letter/particle reveal to the footer component and revert that context on unmount, preventing
duplicate triggers in React Strict Mode. Do not globally kill triggers owned by other sections.

**Alternatives considered**: A new GSAP React adapter package is unnecessary for the existing
component and dependency setup.

## Decision: Use progressive enhancement for pointer response

**Rationale**: Pointer displacement is enabled only for fine, hover-capable pointers. Touch users
receive the same content without hover gestures; reduced-motion users receive a stable static state.

**Alternatives considered**: Applying pointer tracking to touch screens would introduce unwanted
gesture coupling and unnecessary listeners.

## Decision: Retain verified destinations and visibly identify placeholders

**Rationale**: The supplied requirement requests LinkedIn and YouTube utility links, but verified
account URLs are not available. Keep unverified destinations clearly labeled and do not invent URLs.
The footer uses the supplied copyright wording and a light-neutral background with INFORVERSE colors.

**Alternatives considered**: Reusing a third party's identity or guessing social URLs violates
verified-content governance.

## Sources

- GSAP React integration and context cleanup: https://gsap.com/resources/React/
- GSAP ScrollTrigger trigger, scrub, and lifecycle options: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- React effect lifecycle and cleanup: https://react.dev/learn/synchronizing-with-effects
- Three.js API documentation for renderer, buffer geometry, and material disposal:
  https://threejs.org/docs/

## Resolved Unknowns

- Social URLs: unknown; show explicit placeholders until approved.
- WebGL availability: optional enhancement; static readable wordmark is the baseline.
- Content persistence: not needed; all footer configuration is static.
- New dependencies: none; Three.js and GSAP are present in the existing package manifest.

# Implementation Plan: INFORVERSE Hero Banner

**Branch**: `003-inforverse-hero` | **Date**: 2026-12-30 | **Spec**: [spec.md](./spec.md)

## Summary

Reproduce `inforverse-hero-banner.webp` as the authoritative header/hero composition, not an
inspired redesign. Match the supplied 1024 x 530 frame before deriving responsive layouts. Preserve
the exact copy, line breaks, logo, navigation spacing, action treatments, detailed illuminated
globe, network arcs, scroll cue, and angular bottom edge. Keep text and controls as semantic HTML
and use the existing approved logo; never display the complete screenshot behind duplicate controls.
Retain the requested SVG artwork implementation, but do not accept a simplified vector sphere as
an exact match. Asset fidelity is a blocking design gate, not an optional enhancement. Reuse the
existing React, CSS, navigation, GSAP, reduced-motion, and test infrastructure; add no runtime
dependency and do not redesign downstream sections.

## Technical Context

**Language/Version**: TypeScript 5.8, React 19.1

**Primary Dependencies**: Existing Vite 7 and Tailwind CSS 4 setup; existing GSAP/ScrollTrigger
and Lenis behavior remains in place; no additional runtime dependency

**Storage**: None; hero copy and section destinations are static site content

**Testing**: Vitest and React Testing Library for hero content and destinations; Playwright and
axe-core for desktop/mobile navigation, responsive layouts, keyboard operation, reduced motion,
accessibility, and deterministic reference-image comparisons

**Target Platform**: Existing public single-page website in modern desktop, tablet, and mobile
browsers

**Project Type**: Existing single-project frontend web application

**Performance Goals**: Show the hero copy and primary action in the initial viewport; reserve
space for the decorative visual; optimize SVG paths and filters; add no animation library.
Measure artwork size and rendering cost rather than sacrificing reference fidelity silently

**Constraints**: 320px minimum viewport; no horizontal overflow; preserve the supplied logo's
proportions and colors; use only supplied or approved copy; keep existing destinations functional;
the reference screenshot is the visual acceptance target, never a replacement for accessible content

**Scale/Scope**: Update the existing Header and Hero in `src/App.tsx`, the header navigation data
in `src/content/site.ts`, and related rules in `src/styles/index.css`; add a focused decorative
visual component and hero tests. Do not redesign downstream sections or the footer.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Rationale |
|------|--------|-----------|
| Verified brand and content | Validated by automated checks | Reuse the supplied official logo and exact reference copy; introduce no unsupported claims |
| Accessibility and responsiveness | Validated by automated checks | Semantic controls, visible focus, contrast checks, reduced motion, and viewport checks from 320px |
| Typed modular engineering | Validated by automated checks | Reuse typed navigation and isolate artwork without restructuring downstream sections |
| Test-first quality | Validated by automated checks | Failing content/interaction tests and a failing reference comparison precede implementation |
| Resilient motion and performance | Validated by automated checks | Static SVG fallback, reduced-motion support, bounded filters, and animation cleanup |
| Exact reference fidelity (constitution 1.1.0) | Approved deviations; human review pending | SVG approximation and site-wide 80% density approved; measured overlays and known mismatches recorded in quickstart |

No exception is authorized. Passing historical functional tests does not establish visual compliance.
Re-check every gate after implementation; the plan itself is not evidence that a gate has passed.

## Authoritative Reference and Composition Contract

**Source**: `specs/003-inforverse-hero/inforverse-hero-banner.webp`, 1024 x 530 pixels.
Coordinates below are approximate visual measurements from the supplied frame, not extracted design
tokens. Refine them with the native-size overlay; do not use their rounding to justify a mismatch.
The reference is the final authority for shape, lighting, spacing, and color.

| Element | Native-frame target | Required treatment |
|---------|---------------------|--------------------|
| Canvas | x=0..1024, y=0..530 | Midnight navy on the left, richer blue atmospheric glow on the right; no enclosing card |
| Official logo | approximately x=48..214, y=20..81 | Existing logo asset at its intrinsic aspect ratio; transparent surround, no redraw |
| Navigation | approximately x=359..743, y=42 | Home, Services, Solutions, About, Insights; small white labels; Home cyan with underline near y=63 |
| Header action | approximately x=884..987, y=26..57 | Cyan filled pill, white `Get in Touch` label and right arrow |
| Eyebrow | approximately x=50, y=143..156 | Cyan uppercase `INNOVATE · ORCHESTRATE · TRANSFORM`, tracked letters and short underline |
| Headline | approximately x=49..520, y=166..318 | Three lines: `Enterprise` / `Solutions for a` / `Connected Future`; bold sans serif, approximately 54px with 53px line height; last line cyan, preceding lines near-white |
| Supporting copy | approximately x=50, y=343..377 | `Expert consulting and digital asset orchestration` / `to power your business transformation.`; approximately 16px, two lines |
| Primary action | approximately x=50..229, y=405..441 | Transparent navy pill, thin cyan outline, white `Explore Our Services` label and cyan arrow |
| Globe | visible artwork approximately x=500..1024, y=78..500 | Large globe cropped at right and bottom, luminous cyan horizon, recognizable North/Central America, city lights, layered blue ocean and land shading |
| Connections | arcs span approximately x=504..1024, y=78..477 | Multiple thin curved cyan/white paths, bright cyan and warm-white nodes, halos and fine atmospheric particles; match reference placement and density |
| Scroll cue | centered around x=510, y=438..500 | Small `Scroll` label, outlined mouse and thin vertical stem; functional next-section link |
| Bottom edge | left y=471, low point approximately (602,520), right y=436 | Asymmetric shallow angular navy edge over a pale next-section reveal; not a horizontal edge or generic centered chevron |

The small lower-right architectural fragment is part of the reference's next-section reveal.
Reproduce the hero boundary and reveal geometry without inventing or replacing downstream content.
If the existing next section cannot supply the same fragment, record this as an unresolved visual
mismatch and obtain approval for a scoped asset or explicit exception; do not claim an exact match.

## Artwork and Typography Fidelity Gate

- Use a separate decorative `ConnectedWorldVisual` SVG with a fixed reference-space `viewBox`.
  Maintain its aspect ratio, reference crop, geographic orientation, network paths, atmosphere,
  city-light clusters, and node glow. A wireframe, flat circle, generic dots, or unrelated globe
  fails even when its dimensions and palette match.
- Inspect available assets and provenance before drawing. The supplied banner includes baked-in
  text and controls and is not a clean globe layer. Do not stretch, crop, or mask it into the page
  where any duplicated text/control remains visible, and do not embed a raster inside SVG to claim
  compliance with the vector requirement.
- First produce and compare a static vector artwork proof. If the reference's photographic detail
  cannot be reproduced with the available SVG artwork, stop visual sign-off and request approved
  source/vector artwork or explicit permission for a clean, text-free raster alternative. No
  medium change or relaxed fidelity is pre-approved by this plan.
- Inspect installed font assets and compare glyph shapes, weight, tracking, and line metrics.
  Match the reference rather than assuming a particular font name from the screenshot. Missing
  font/source assets are recorded constraints, not a reason to approve a visibly different result.
- Use measured colors from the source during implementation. Navy, cyan, white, atmospheric blue,
  and warm node lights must be matched independently; approximate color names are not final tokens.

## Responsive and Motion Rules

- At 1024 x 530 and default text sizing, reproduce the reference frame and explicit desktop headline
  line breaks. Do not allow existing hero min-height, oversized display type, header backgrounds,
  borders, or centered containers to override the target geometry.
- At 1440px, scale the desktop composition coherently, retaining left alignment, globe crop,
  navigation hierarchy, and angular boundary. Do not stretch the SVG or enlarge only the globe.
- At 768px, 375px, and 320px, adapt the composition with mobile navigation and reflowing text;
  prioritize readable copy and operable actions over forcing the 1024px frame into a narrow screen.
  Desktop line breaks may relax for mobile, zoom, and enlarged text. Record these intentional
  accessibility adaptations separately from native-frame mismatches.
- Preserve readable content if artwork fails. Keep the header destinations and both CTAs valid,
  and make the scroll cue a keyboard-operable link to the next existing section.
- Establish the static match first. Then use existing GSAP for sequential network-line drawing
  with dash offsets, subtle node pulses, and restrained atmospheric movement. Do not rotate or
  shift the base globe away from its reference pose. Clean up timelines and SVG resources.
- Reduced motion immediately displays the complete static composition. Visual comparison mode
  also freezes all animation in that state; no entrance animation may hide text or controls.

## Implementation and Visual Acceptance Sequence

1. Capture the current header/hero and write failing content, interaction, and visual checks.
   Archive the supplied reference unchanged; do not replace it with a current-render screenshot.
2. Confirm the exact logo, font availability, static SVG proof, and bottom-reveal asset strategy.
   Resolve artwork blockers before claiming that an exact reproduction is feasible.
3. Match the native-size static frame: header, copy, controls, background, globe and arcs, scroll
   cue, then bottom boundary. Keep the application semantic and downstream sections unchanged.
4. Add responsive behavior, failure fallbacks, and bounded animation without regressing the static
   target. Run functional, accessibility, reduced-motion, and responsive checks.
5. Capture the top-left 1024 x 530 page region at a 1024 x 530 CSS viewport, Chromium, device scale
   factor 1, 100% zoom, loaded fonts, scroll position zero, and frozen motion. Record browser and
   platform versions. Produce a 50% reference overlay and a pixel-difference image.
6. Require all native-frame element bounds and headline baselines to be within 3 CSS pixels of the
   refined reference measurements; exact labels and three-line desktop headline are mandatory.
   As an initial project acceptance threshold, permit at most 1% differing pixels with a per-pixel
   comparison threshold of 0.1. This is a required target, not a measured result. Do not mask the
   globe, text, logo, CTAs, or bottom boundary to make it pass. Do not loosen tolerances without
   documented reviewer approval explaining the mismatch.
7. Review full-frame and separate header, text/CTA, globe, and bottom-edge crops. Numeric agreement
   does not excuse wrong geography, simplified lighting, missing arcs, incorrect type, or missing
   architectural detail. Require reviewer approval of the overlay and detailed artwork.
8. After reference approval, establish deterministic implementation regression snapshots for 320px,
   375px, 768px, 1024px, and 1440px widths. A self-generated snapshot is a future regression baseline,
   not evidence of matching the supplied reference. Record viewport heights and intentional reflows.
9. Run existing unit/browser suites, accessibility checks, and production build. Record actual
   commands, screenshots, differences, failures, and any remaining asset limitations. Do not reuse
   earlier quickstart test results as evidence for the newly introduced visual-fidelity gate.

## Dependent Artifact Reconciliation

This update is limited to the constitution and plan. Before implementation, synchronize research,
quickstart, contracts, and any tasks with the stricter reference gate. In particular, the research
claims that a compact vector treatment is sufficient and the historical quickstart results do not
prove exact reproduction. Preserve the spec's semantic-content and responsive requirements; tighten
its visual acceptance criteria to reflect this plan rather than treating broad composition guidance
as permission for an approximate illustration. No historical implementation result is invalidated
as a functional result, but visual compliance remains unverified.

## Approved Implementation Exception (2026-12-30)

The requester selected **Keep pure SVG**: implement the closest detailed vector recreation while
explicitly accepting that it will not be pixel-identical to the photographic globe. This supersedes
the blocking requirement for original photographic-detail vector source artwork only. The feature
implementer owns this scoped exception. It applies to globe rendering detail, not semantic content,
layout, navigation, responsiveness, or accessibility. No raster globe or embedded screenshot is
approved. Record comparison evidence and remaining differences without claiming that the whole-frame
1% pixel target passed. Reviewer acceptance of the vector result is still required. If matching
source artwork becomes available, replace the approximation and re-run the reference gate.
The supplied logo is a white-backed square with different lettering/colors from the reference.
Preserve that asset unchanged; crop only outer whitespace in its display box, without stretching,
recoloring, or removing any brand content. This known supplied-asset mismatch must be reported.
The existing downstream section does not contain the architectural fragment in the reference;
preserve downstream content and report the missing fragment rather than inventing a replacement.

## Approved Site-Wide Density Revision (2026-12-30)

The requester subsequently selected **Entire website** for the 80% size/adaptive-design change.
This explicitly expands presentation scope beyond the header/hero: apply a shared `--site-scale`
value of `0.8` to typography, spacing, fixed dimensions, and viewport-based sizing throughout the
site, without changing section content, destinations, or behavior. Preserve full-width containers,
responsive breakpoints, and intrinsic logo proportions. Do not use transform-based page shrinking
or browser zoom, which can leave empty viewport space and distort geometry-dependent interactions.

Readability and usability override literal shrinking: body/supporting copy remains at least 16px,
small navigation/metadata labels at least 12px, and primary links/buttons/menu controls at least
44px tall. The hero keeps a sufficient minimum height for the larger readable copy and controls.
Artwork remains pure SVG. Keep the decorative globe aligned to the viewport's right edge.
The native reference remains a composition guide; exact original pixel coordinates and the prior
whole-frame pixel target no longer apply to the approved 80% presentation. Compare and record the
new result honestly, including the SVG approximation, supplied-logo mismatch, and missing lower-right
architectural fragment. Preserve a compact footer wordmark at approximately 80% of its prior size.

## Project Structure

### Documentation (this feature)

```text
specs/003-inforverse-hero/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── hero-interactions.md
├── checklists/
│   └── requirements.md
├── requirement.md
└── spec.md
```

### Source Code (repository root)

```text
src/
├── components/
│   └── hero/
│       └── ConnectedWorldVisual.tsx
├── content/
│   └── site.ts
├── test/
│   └── App.test.tsx
├── App.tsx
└── styles/
    └── index.css

tests/
└── e2e/
    └── hero.spec.ts

public/
└── images/
    └── inforverse-logo.webp
```

**Structure Decision**: This remains the repository's existing single React application. Keep the
Header and Hero in `src/App.tsx`; update the existing data-driven header destinations in
`src/content/site.ts`; add only the decorative connected-world visual under
`src/components/hero/`; and scope CSS edits to header and hero selectors in
`src/styles/index.css`. Extend existing tests without changing downstream sections.

## Complexity Tracking

No exception is authorized. Artwork fidelity and the next-section reveal remain blocking
verification items until the reference-comparison evidence satisfies this plan.

## Final Validation Status (2026-12-30)

The revised implementation passes 12 unit tests, 27 browser tests (3 intentional skips), the
header/hero static and animated accessibility checks, and the production build. The shared 0.8
scale and readable minimums are verified in browser tests. The header uses an independent navy
background and dark contact-action text for contrast. Full-frame and cropped reference overlays,
differences, numeric results, and known artwork/logo/reveal deviations are recorded in quickstart.
Functional implementation and evidence tasks are complete; human visual acceptance is not claimed.

## Logo-Proportional Header Revision (2026-12-30)

The requester designated `specs/inforverse_spec_kit/references/inforverse-homepage-reference.webp`
as the header proportion/alignment guide and asked to keep the logo intact. The current logo at
`public/images/inforverse-logo.webp` is a 195 x 87 landscape asset. Earlier white-square asset and
outer-whitespace crop notes describe the previous file and are superseded for the current header.
Do not modify the asset, redraw it, crop it, offset it, or force it into a square.

Set the image's intrinsic dimensions to 195 x 87 and display it at width 100%, height auto in normal
flow. Use a bounded responsive brand width, with header height derived from that width, the native
87/195 height ratio, and equal vertical padding. At the existing 0.8 scale, padding is 12px per side;
mobile logo width is 128px, desktop width ranges from 140px to 195px, and the 1024px layout uses 156px.
Center navigation/menu controls vertically. Position the mobile menu at the header's actual bottom,
reserve at least 24px of desktop hero clearance or 32px mobile clearance, and derive section anchor
scroll margins from the same header-height token. Existing 80% density, destinations, semantic names,
accessibility, approved SVG artwork, and downstream content remain unchanged.

Validate full-image geometry and header containment at 320, 375, 768, 801, 1024, and 1440px, including
the mobile/desktop breakpoint boundary. Capture header screenshots and compare alignment/hierarchy
with the full homepage reference; do not treat this header-only change as a whole-page visual match.

Validation note: the provided homepage-reference file currently contains a 1024 x 345 ERP-only crop,
not a header. It was left untouched. Header-only comparison evidence therefore uses the existing
feature hero reference at native width, with that source and limitation recorded in quickstart.
The logo/header functional checks pass; no exact-match claim against the ERP-only crop is made.

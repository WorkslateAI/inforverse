# Quickstart Validation: INFORVERSE Hero Banner

## Prerequisites

- Existing Node.js/npm dependencies are installed.
- A modern browser is available for desktop and mobile checks.
- Use the supplied `inforverse-hero-banner.webp` as visual reference; do not display its embedded
  text and controls as the page's actual content.

## Automated Checks

```powershell
npm test
npm run test:e2e
npm run build
```

Expected outcomes:

- Unit tests confirm the approved hero copy, accessible heading, CTA labels and destinations, and
  header navigation data.
- Browser tests confirm section navigation, contact and service actions, mobile menu operation,
  reduced-motion behavior, and responsive layout.
- Accessibility checks report no serious or critical hero/header violations.
- The production build completes without errors.

## Manual Visual and Interaction Review

1. At desktop width, compare the hero composition, copy hierarchy, logo proportions, blue emphasis,
   connected-world visual, service action, and scroll cue with the supplied reference.
2. At 320px and 375px widths, verify that the header is operable, the headline wraps without
   clipping, and the primary action remains visible.
3. Use keyboard-only navigation to activate every header destination and both hero actions.
4. Enable reduced motion and verify that no content or action depends on an animation.
5. Disable or remove the decorative visual and verify that the hero message and destinations remain
   complete.

## Evidence

Record actual unit/browser results, viewport dimensions, accessibility findings, and build status
with the implementation results. Do not claim unmeasured performance or usability outcomes.

## Implementation Results (2026-12-30)

- `npm test`: passed, 3 test files and 11 tests.
- `npm run test:e2e`: passed, 20 tests; 2 desktop-only tests were skipped in the mobile project.
- Responsive/reduced-motion browser checks passed at 320px, 375px, 768px, 1024px, and 1440px.
- The automated axe check reported no serious or critical violations.
- `npm run build`: passed. Vite emitted its existing advisory for the 531.91 kB lazy particle-animation chunk.

## Revised Visual Validation (2026-12-30)

Earlier results above cover the previous implementation only. Re-run all suites for this revision.
Capture a static 1024 x 530 desktop frame at device scale 1, scroll position zero, and loaded fonts.
Compare element positions, headline lines, controls, and angular edge with the supplied reference.
Create a reference overlay and difference image, and report differences without masking the globe.
The requester approved pure-SVG artwork that is not pixel-identical to the photographic globe.
Do not report the original whole-frame 1% difference target as passed without measurement.
Also capture layouts at 320px, 375px, 768px, and 1440px and check keyboard, reduced motion, visual
failure, mobile menu, no overflow, and automated accessibility. Preserve the original logo; its
white-backed appearance and the absent next-section architectural fragment are known differences.

## Final Pure-SVG and 80% Density Results (2026-12-30)

The requester approved a detailed pure-SVG approximation, followed by 80% density across the entire
website. Original 100% reference coordinates and pixel-identity acceptance are superseded by this
approved presentation change; content, destinations, accessibility, and responsive behavior remain.

- `npm test`: passed, 3 files and 12 tests. The new headline/globe checks failed before the hero
  implementation; the new density check failed before the scale token was introduced.
- `npx playwright test --reporter=line --workers=2`: passed, 27 tests and 3 intentional skips.
  The skipped cases are two desktop-only footer checks and the desktop native-frame check on mobile.
- Browser coverage includes 320px, 375px, 768px, 1024px, and 1440px layouts, no horizontal overflow,
  mobile navigation, keyboard destinations, visual failure, reduced motion, the scaled frame,
  and the site-wide density/readability minimums.
- Scoped header/hero axe checks passed with no serious or critical violations at 320px and 1024px,
  with reduced motion enabled and disabled; the existing whole-page accessibility checks also pass.
- One earlier mobile five-viewport screenshot batch exceeded the default 30-second test budget
  during parallel build work. It now has a 60-second budget, with all layout assertions retained;
  the final full suite passed using two workers.
- `npm run build`: passed, 1599 modules transformed. The existing 531.91 kB lazy particle-animation
  chunk still triggers Vite's advisory; no new runtime dependency was added.
- The CSS scale token is `--site-scale: 0.8`. At the 1024px desktop viewport, tests confirm a 12.8px
  root size, 44px hero headline, body/supporting copy at least 16px, and primary controls at least
  44px tall. Navigation/metadata labels retain a 12px minimum. Layout containers remain full width.
- The pure-SVG globe has 14 curved routes, 13 highlighted nodes, 768 deterministic city-light marks,
  recognizable Americas, atmospheric shading, GSAP drawing/pulsing, cleanup, and a static fallback.

### Screenshot and Comparison Evidence

- Desktop 1024 x 530 capture: `test-results/hero-evidence/hero-80-percent-1024.png`.
- 50% reference overlay: `test-results/hero-evidence/reference-overlay-50.png`.
- Unmasked difference: `test-results/hero-evidence/reference-difference.png`.
- Region overlays and numeric metrics: `test-results/hero-evidence/overlay-*.png` and
  `test-results/hero-evidence/reference-metrics.json`.
- Responsive captures: `test-results/hero-hero-stacks-without-o-8aed9--widths-with-reduced-motion-desktop/`
  and the corresponding `-mobile/` directory, with `hero-320.png` through `hero-1440.png`.
- Reference capture settings: Chromium 161.0.8219.4 on Windows 10.0.22631, 1024 x 530 CSS viewport,
  device scale 1, default browser zoom, loaded fonts, scroll position zero, reduced motion enabled.
  These local test artifacts are ignored and are regenerated/cleared by subsequent Playwright runs.
- Diagnostic comparison with the original unscaled reference finds 50.293% differing pixels when
  any RGB channel differs by at least 26/255; mean absolute RGB error is 52.956/255. This is not the
  Playwright YIQ comparator and is not a pass against the original 1% target. The 80% presentation
  and SVG approximation are intentionally different; the evidence is for transparent human review.

### Remaining Visual Differences

The globe is a vector approximation rather than photographic artwork. The unchanged supplied logo
has a white background and different lettering/colors from the pictured reference. The lower-right
architectural fragment is not available in the existing downstream section and was not invented.
The top header has its own navy background, and the cyan contact action uses dark text, to provide
reliable contrast. Body text/control minimums and the hero's minimum height take precedence over
literal 80% shrinking. Final artistic/reference acceptance remains a human review decision.

## Intact Logo Header Results (2026-12-30)

The requester supplied the full homepage reference and asked to resize the header relative to the
logo. The current asset is a 195 x 87 landscape image, not the white square described by historical
results above. Its file, colors, and complete image are preserved; square dimensions, negative
positioning, clipping, and the added white brand background have been removed.

- `npm test`: passed, 12 tests across 3 files.
- `npx playwright test tests/e2e/hero.spec.ts --reporter=line --workers=1`: passed, 19 tests and one
  intentional desktop-frame skip on mobile. This is the focused header/hero suite; historical
  whole-suite results above are not a new whole-suite run for this header change.
- New logo regression coverage first failed on the old 400 x 400 image attributes. It now checks
  full 195/87 aspect ratio, no cropping/offset, balanced header padding, centered controls, menu
  anchoring, hero clearance, and no horizontal overflow at 320, 375, 768, 801, 1024, and 1440px.
- Existing keyboard, navigation, mobile-menu, reduced-motion, visual-failure, density, and header/hero
  accessibility checks pass. The four-scan accessibility matrix now has a 90-second total budget;
  earlier concurrent validation timed out. Resize measurements wait for two animation frames and
  read image/brand/header rectangles atomically to avoid comparing different resize frames.
- `npm run build`: passed. Vite reports the existing 531.91 kB particle chunk advisory and a missing
  `/images/inforverse-generated-homepage-mockup.png` ERP background reference. The missing downstream
  image is outside this header change; it was not restored or replaced without approval.
- Header height follows responsive logo width times 87/195 plus equal 12px top/bottom padding at
  the existing 0.8 site scale: approximately 81.1px on mobile, 93.6px at 1024px, and 111px at 1440px.
  Brand widths are 128px, 156px, and 195px respectively. Image height remains auto.
- Expanded mobile navigation uses the header's actual bottom; section scroll margins include the
  header height plus 12px, and hero content reserves 24px desktop or 32px mobile clearance.

### Header Visual Evidence

Screenshots were inspected at 320px, 1024px, and 1440px, with 900px viewport height, reduced motion,
and the desktop project's device scale 1. They are saved under
`test-results/hero-header-fits-the-intac-fdc1d-ation-across-viewport-sizes-desktop/header-logo-*.png`.
The supplied homepage-reference file was not modified. At validation time it contains a 1024 x 345
ERP section only, with no header, so it cannot provide a current header comparison. The existing
feature hero reference (`specs/003-inforverse-hero/inforverse-hero-banner.webp`) supplies the separate
header diagnostic. `test-results/header-logo-evidence/` contains the current ERP-only source copy,
the existing hero's header crop, actual desktop header crop, 50% overlay, raw difference, and
comparison metadata. The header-only diagnostic compares the top 1024 x 100 pixels at native width;
it is not a claim of matching the current ERP-only image or of pixel-identical 80% presentation.
The new header preserves the full logo, left-brand/right-navigation hierarchy, pill contact action,
and balanced vertical alignment. Existing SVG-artwork/whole-page visual exceptions remain unchanged.
Generated test artifacts are ignored and may be cleared by subsequent Playwright runs.

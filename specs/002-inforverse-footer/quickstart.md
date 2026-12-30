# Quickstart Validation: Footer

## Prerequisites

- The existing Node.js/npm project dependencies are installed.
- A modern browser is available for desktop and mobile checks.
- The supplied `united-carriers-footer-reference.webp` is used only as visual inspiration.

## Automated Checks

```powershell
npm test
npm run test:e2e
npm run build
```

Expected outcomes:

- Unit tests confirm the footer wordmark, semantic links, placeholder labeling, reduced-motion
  fallback, and cleanup behavior.
- Desktop/mobile browser tests confirm navigation, keyboard focus, reduced-motion behavior, static
  fallback, and zero horizontal overflow at 320px and larger.
- The production build completes without pulling Three.js into the initial application chunk.

## Manual Visual Review

1. Scroll to the footer with motion enabled and verify the wordmark reveals progressively.
2. On a fine pointer device, move over the wordmark and verify restrained displacement and smooth
   return to rest.
3. Scroll the footer away and back; confirm off-screen rendering pauses and the reveal does not
   duplicate.
4. Emulate reduced motion and verify the wordmark and every destination are immediately available.
5. Disable WebGL and verify the static dotted wordmark remains legible.
6. Review desktop, tablet, and 320px mobile layouts for stacking, focus visibility, contrast, and
   unintended horizontal overflow.

## Performance and Accessibility Evidence

Record measured build chunk sizes, browser test results, accessibility findings, and Lighthouse
scores in the feature validation report. Do not claim unmeasured targets.

## Implementation Results (2026-12-30)

- `npm test`: passed, 7 tests across 3 files.
- `npm run test:e2e`: passed, 10 tests; 2 desktop-only tests were skipped in the mobile project.
  The page-level axe check found no serious or critical violations, and the footer was present in
  the analyzed page.
- `npm run build`: passed. The initial JavaScript bundle measured 385.96 kB (129.63 kB gzip);
  `ParticleTextAnimation` was emitted as a separate 531.91 kB chunk (133.17 kB gzip), so Three.js
  is not part of the initial bundle. Vite reported that the lazy particle chunk exceeds its 500 kB
  advisory threshold.

## Feature: Replace Hero Banner with Animated SVG Globe

Update the existing INFORVERSE homepage hero section.

### Requirements

1. Replace the current raster hero background with a responsive **SVG vector illustration**.
2. Use `inforverse-hero-banner.webp` as the exact visual reference for the globe, lighting, colours and composition.
3. Recreate the globe using SVG vector graphics.
4. Add animated interconnected curved lines and glowing connection points around the globe to represent global enterprise connectivity.
5. Animate network connections using SVG `stroke-dasharray`, `stroke-dashoffset` and subtle opacity transitions.
6. Add subtle glowing particles and connection nodes using SVG filters.
7. Preserve the existing hero headline, typography, navigation, CTA and layout.
8. Use the exact existing `inforverse-logo.webp` asset for company branding. Do not recreate, redraw, distort or modify the logo.
9. Maintain the original midnight navy, electric blue and cyan colour palette.
10. Implement responsive SVG scaling without distortion or horizontal overflow.

### Animation

Use GSAP for:
- Sequential network-line drawing.
- Pulsating connection nodes.
- Subtle globe rotation or atmospheric movement.
- Continuous, smooth connection animations.

### Performance

- Prefer SVG over large raster backgrounds.
- Avoid unnecessary Three.js rendering.
- Respect `prefers-reduced-motion`.
- Ensure proper animation cleanup.
- Provide a static SVG fallback.

### Acceptance Criteria

The resulting hero should closely match the original reference composition while replacing the raster globe with an
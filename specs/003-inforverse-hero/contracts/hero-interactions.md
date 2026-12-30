# Hero and Header Interaction Contract

## Header

- The brand link targets `#home`.
- Primary navigation presents Home, Services, Solutions, About, and Insights, each targeting its
  existing section.
- “Get in Touch” targets the existing `#contact` section.
- The current destination is identified semantically and visually.
- On narrow screens, the menu can be opened, closed, and used by keyboard and touch; selecting a
  destination closes the menu.
- Every focusable header control has a visible focus indicator.

## Hero

- The full headline is “Enterprise Solutions for a Connected Future.”
- The supporting copy and brand statement match `spec.md`.
- “Explore Our Services” targets `#services`.
- The scroll cue targets the next content section.
- The connected-world visual is decorative unless an informative alternative is supplied; it
  cannot obscure copy or controls.

## Responsive and Reduced-Motion Behavior

- From 320px through wide desktop, header controls and hero content remain readable and do not
  create horizontal overflow.
- Narrow layouts stack the copy and visual while keeping the primary action visible.
- Reduced motion displays the full static hero immediately and does not require visual effects to
  reveal content.
- When the decorative visual cannot load, header navigation, hero copy, and actions remain usable.

## Reference Revision (2026-12-30)

- At 1024 x 530, the headline has three lines: Enterprise / Solutions for a / Connected Future.
- The hero action is an outlined pill; the header contact action is a filled rounded pill.
- The centered Scroll link includes a mouse-shaped indicator and reaches Services.
- The decorative visual is pure SVG with recognizable Americas, city lights, curved connections,
  atmospheric shading, and glowing nodes. Raster images and foreignObject are not permitted.
- GSAP animation is cleaned up on unmount and disabled when reduced motion is requested.
- The requester approved a detailed vector approximation, not a claim of photographic identity.
- The supplied logo remains unchanged; downstream content is outside the revision scope.

## Approved 80% Density Revision (2026-12-30)

- Apply the shared 0.8 scale across the website without changing content or link destinations.
- Preserve full-width containers and supported responsive breakpoints; do not use page transforms
  or blanket browser zoom. Retain 16px copy, 12px labels, and 44px primary control minimums.
- The scaled desktop headline remains three lines. At 1024px its font size is 44px; the hero keeps
  sufficient minimum height for readable supporting copy and actions, and the globe stays right-aligned.
- Header navigation has an independent navy background for contrast at the top and while scrolling.
- The original pixel coordinates are replaced by the approved scale/readability contract above.

## Intact Logo Header Revision (2026-12-30)

- Render the current 195 x 87 landscape logo at its native aspect ratio without cropping, negative
  offsets, distortion, recoloring, or asset changes. The brand link continues to target Home.
- Header height is derived from responsive logo width plus balanced vertical padding; center header
  controls vertically and anchor the expanded mobile menu to the header's actual bottom.
- Hero content and section anchor destinations clear the resized fixed header. Keep the shared 80%
  scale and all previous navigation, keyboard, reduced-motion, and control-size requirements.
- Earlier requirements about trimming a white square logo no longer describe the current asset.

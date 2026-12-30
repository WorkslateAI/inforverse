# Phase 0 Research: INFORVERSE Hero Banner

## Decision: Reuse the existing React application and navigation model

**Rationale**: The repository already has a typed single-page section navigation, fixed desktop
and mobile header behavior, section anchors, a reduced-motion preference, and Vitest/Playwright
coverage. Updating these in place avoids a new route or duplicate navigation system.

**Alternatives considered**: Replacing the Header/Hero with a new page framework or introducing a
second navigation model would add complexity without serving the requested banner.

## Decision: Keep the visual reference separate from page copy and controls

**Rationale**: The supplied hero banner is a screenshot with embedded logo, navigation, and text.
Using it as a complete background would duplicate content, prevent responsive reflow, and make the
copy and controls inaccessible. The public image inventory includes the approved logo, a homepage
reference image, and a generated mockup, but no separately listed connected-globe illustration.

**Alternatives considered**: Using the full screenshot as the hero image or background was rejected
because embedded controls and text would scale or clip independently from the real page content.

## Decision: Create a decorative connected-world vector visual

**Rationale**: A compact SVG visual can scale with the two-column desktop composition and narrow
mobile layout, remain decorative to assistive technology, and avoid an additional large raster
asset. The wordmark, headline, support copy, and actions remain real page content.

**Alternatives considered**: Reusing the whole reference screenshot was rejected. Adding a 3D
renderer or animation package is unnecessary for the static visual direction in the specification.

## Decision: Use one primary hero action and a distinct header contact action

**Rationale**: The reference presents “Explore Our Services” in the hero and “Get in Touch” in the
header. Map each to the existing Services and Contact sections. Keep Home, Services, Solutions,
About, and Insights as header navigation destinations; remove Contact from the primary navigation
list when the header contact action is added.

**Alternatives considered**: Keeping an additional hero CTA not present in the reference would
weaken the visual hierarchy. An external contact route cannot be assumed because approved contact
details are unavailable.

## Decision: Preserve existing scroll and motion behavior

**Rationale**: The current site already handles reduced motion for smooth scrolling and uses local
animation cleanup. The hero visual does not require animation; if ambient motion is retained, it
must remain subtle and the static illustration and all actions must work under reduced motion.

**Alternatives considered**: Adding a new animation framework or making the visual necessary to
understand the offer would increase performance and accessibility risk.

## Resolved Unknowns

- Hero copy and visible labels: taken from the supplied banner reference and specified verbatim in
  `spec.md`.
- Navigation destinations: reuse the existing Home, Services, Solutions, About, Insights, and
  Contact section anchors.
- Contact destination: the existing `#contact` section; do not invent external contact details.
- Hero artwork: use a decorative vector treatment; the provided screenshot remains visual guidance.
- New dependencies or persistence: none.

## Sources

- Existing hero/header implementation and responsive styles: `src/App.tsx`,
  `src/styles/index.css`, and `src/content/site.ts`.
- Decorative image alternatives should not repeat adjacent text and can be hidden from assistive
  technology when they are purely illustrative:
  https://www.w3.org/WAI/tutorials/images/decorative/
- The SVG viewport and `viewBox` provide a scalable coordinate system for embedded vector artwork:
  https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/svg

## Revision: Reference-Aligned Pure SVG (2026-12-30)

The requester chose Keep pure SVG and explicitly accepted a non-pixel-identical vector recreation
of the photographic globe. The earlier compact wireframe decision is superseded: use recognizable
geography, city-light clusters, layered atmospheric shading, curved network routes, and node glow.
Keep all text and controls semantic. Reuse GSAP with cleanup and a complete reduced-motion fallback.
The original logo has a white background and different lettering from the reference; retain its
colors and aspect ratio, cropping only outer whitespace. The architectural fragment is unavailable
in the existing next section; leave downstream content unchanged and disclose the mismatch.
Validate native-frame layout and responsive behavior independently from artistic approximation.
Historical passing tests do not prove compliance with the revised design.

## Revision: Site-Wide 80% Density (2026-12-30)

The requester selected the entire website. Use a shared CSS scale token for fixed/viewport units
and a scaled root font for rem-based values; preserve full-width containers and breakpoints.
A browser probe showed blanket root zoom shrinking the globe's right edge to about 819px at a
1024px viewport, leaving unused horizontal space, so blanket zoom was rejected. Retain 16px body
copy, 12px labels, and 44px primary controls. Give the fixed header a navy background independent
of the underlying page so navigation contrast is reliable. Details and results are in quickstart.

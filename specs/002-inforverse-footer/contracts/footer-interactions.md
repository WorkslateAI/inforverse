# Footer Interaction Contract

## Content and Navigation

- The footer contains one accessible wordmark name: `INFORVERSE`.
- Primary section links are intentionally omitted from the footer.
- Back to Top is a semantic link targeting the existing `#home` section, with a visible focus indicator.
- Legal or social destinations without approved URLs are visibly labeled placeholders and are not
  presented as verified external links.

## Wordmark Motion

- When reduced motion is not requested, entering the footer viewport starts a left-to-right staggered
  reveal with smooth opacity/scale transitions.
- Scroll position may scrub the reveal; scrolling away reverses or resets it without creating
  duplicate timelines or triggers.
- Pointer displacement operates only on fine hover-capable devices and eases to rest on pointer exit.
- The visual particle field is decorative and does not replace the accessible text alternative.

## Static and Reduced-Motion Behavior

- With reduced motion enabled, display the complete static wordmark without motion-driven delays.
- When WebGL is unavailable or initialization fails, display the static dotted/halftone fallback.
- Core navigation and footer content remain usable without JavaScript-driven visual effects.

## Responsive Behavior

- Desktop utility groups are arranged horizontally when space permits.
- Tablet and mobile utility groups stack or wrap without clipping.
- The wordmark remains within the viewport from 320px upward.

## Resource Lifecycle

- Footer-owned animation contexts, observers, pointer listeners, and animation frames are cleaned up
  when the footer unmounts.
- Three.js geometry, materials, and renderer resources are disposed.
- Off-screen state pauses frame rendering; returning to view resumes only when motion is permitted.

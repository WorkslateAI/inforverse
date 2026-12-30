# UI Interaction Contract

## Navigation Contract

- Each navigation item MUST resolve to an element whose `id` exactly matches the destination.
- Selecting a navigation item MUST move to the section and expose the destination through a visible
  focus or active state.
- The mobile menu control MUST expose its expanded state and close after a successful destination
  selection.

## Hero CTA Contract

| Control | Destination | Required outcome |
|---------|-------------|------------------|
| Explore Our Services | ERP Support | The ERP section becomes visible |
| Discover Our Solutions | Digital Asset Orchestration | The digital asset section becomes visible |

## FAQ Contract

- Each item MUST provide a button control with a question label.
- The control MUST expose `aria-expanded`.
- The answer region MUST be associated with the control.
- Activation by keyboard or pointer MUST change only the item's visibility and expanded state.

## Architecture Contract

- Every visual label MUST have an equivalent text label in the document.
- Animation MUST NOT be the only mechanism explaining relationships.
- Mobile layouts MUST avoid horizontal overflow.

## Fallback Contract

- If reduced motion is requested, reveal and parallax behavior MUST NOT run.
- If WebGL or Three.js is unavailable, a static architecture or network fallback MUST remain visible.
- Unavailable images MUST retain layout dimensions and meaningful alternative text.

## Placeholder Contract

- Testimonial, partner, certification, customer, performance metric, and insight placeholder content
  MUST include visible placeholder or draft labeling.
- The contact CTA MUST use an approved destination or a clearly marked configuration placeholder.

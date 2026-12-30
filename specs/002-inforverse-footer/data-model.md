# Phase 1 Data Model: Premium Cinematic INFORVERSE Footer

## FooterNavigationItem

- **Fields**: label, destination, group, status
- **Validation**: label and destination are required; destination is either a valid in-page anchor
  or a visibly labeled placeholder; status is `verified` or `placeholder`
- **Relationships**: footer utility items are legal placeholders or the verified return link

## Wordmark

- **Fields**: text, accessibleName, visualMode
- **Validation**: `text` and `accessibleName` are exactly `INFORVERSE`; visual mode is animated or
  static; decorative visual nodes are not separately announced
- **Relationships**: has one semantic text alternative and a decorative dotted visual layer

## Particle

- **Fields**: basePosition, revealOrder, opacity, size, displacement
- **Validation**: values are finite and bounded to the wordmark display area; displacement returns
  to the base position when pointer influence ends
- **Relationships**: belongs to the wordmark particle field and is rendered as part of one geometry

## MotionPreference

- **Fields**: reducedMotion, pointerCapability, visibility
- **Validation**: motion is disabled when reduced motion is requested; pointer response is enabled
  only for a fine hover-capable pointer; animation work pauses when the footer is not visible

## ParticleFieldState

- **States**: static, loading, active, paused, fallback, disposed
- **Transitions**:
  - `static -> loading` when the footer nears view and motion is permitted
  - `loading -> active` when the renderer initializes successfully
  - `loading -> fallback` when graphics initialization fails or is unavailable
  - `active -> paused` when the footer leaves view
  - `paused -> active` when the footer returns to view and motion remains permitted
  - any mounted state -> `disposed` when the component unmounts
- **Invariant**: static wordmark text and footer navigation remain available in every state

## Data Lifecycle

Footer configuration is static and needs no persistence, API, or server-side state.

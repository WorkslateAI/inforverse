# Phase 1 Data Model: INFORVERSE Hero Banner

## HeroContent

- **Fields**: brandStatement, headline, emphasizedPhrase, supportingCopy
- **Validation**: each field is required and uses the exact approved content in `spec.md`; the
  emphasized phrase is contained within the full headline and does not replace its meaning
- **Relationships**: presented in reading order within the home-page hero

## HeaderDestination

- **Fields**: label, destination, order, active
- **Validation**: label and destination are required; destination resolves to an existing page
  section; labels are Home, Services, Solutions, About, or Insights; active is true only for the
  current section
- **Relationships**: each destination is represented by one keyboard-operable header link

## HeroAction

- **Fields**: label, destination, role
- **Validation**: label and destination are required; Explore Our Services targets Services;
  Get in Touch targets Contact; role is primary hero action or header contact action
- **Relationships**: actions navigate to existing page sections

## HeroVisual

- **Fields**: subject, decorative, alternative
- **Validation**: subject communicates a connected world or networked globe; decorative is true
  when it adds no information beyond the adjacent headline; a decorative visual is hidden from
  assistive technology; meaningful alternatives describe the visual without duplicating claims
- **Relationships**: supports HeroContent and never replaces the headline or actions

## MotionPreference

- **Fields**: reducedMotion
- **Validation**: reduced motion does not hide or delay copy, links, actions, or a static visual
- **Relationships**: constrains optional hero visual motion only

## Data Lifecycle

Hero content, navigation labels, actions, and section destinations are static site configuration.
No persistence, API, or server-side state is required.

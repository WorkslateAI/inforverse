# Phase 1 Data Model: INFORVERSE Enterprise Website

## PageSection

- **Fields**: id, navigationLabel, heading, eyebrow, body, callToAction
- **Validation**: id must be unique and match a valid anchor destination
- **Used by**: Header, section navigation, active-section state

## NavigationItem

- **Fields**: label, destination, order
- **Validation**: label is one of Home, Services, Solutions, About, Insights, or Contact; destination
  must exist
- **State**: active or inactive

## Service

- **Fields**: name, description, icon, category
- **Validation**: ERP and digital-asset names must match supplied approved copy; description must
  not contain invented benefits or metrics
- **Relationships**: belongs to ERP Support or Digital Asset Orchestration

## ArchitectureComponent

- **Fields**: name, role, category
- **Validation**: component must describe banking systems, payment infrastructure, orchestration,
  wallets, liquidity, settlement, reconciliation, or audit evidence
- **Relationships**: connected components form a directed or grouped architecture explanation

## FAQItem

- **Fields**: id, question, answer
- **Validation**: question and answer are required; topic must match an approved FAQ domain
- **State**: expanded or collapsed

## CredibilityPlaceholder

- **Fields**: section, label, status
- **Validation**: status must be explicitly "Placeholder" or "Draft"; no placeholder may be presented
  as verified

## State Rules

- Navigation active state follows the viewport's current section.
- Mobile navigation opens and closes through a visible, labeled control.
- FAQ items may expand independently unless the interaction contract chooses a single-open accordion.
- Reduced motion disables or replaces reveal and parallax behavior.
- WebGL availability controls enhancement use, never core content availability.

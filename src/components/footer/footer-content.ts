export type FooterNavigationItem = {
  label: string
  destination: string
  group: 'legal' | 'return'
  status: 'verified' | 'placeholder'
}

export type Wordmark = {
  text: 'INFORVERSE'
  accessibleName: 'INFORVERSE'
  visualMode: 'animated' | 'static'
}

export type Particle = {
  basePosition: readonly [number, number, number]
  revealOrder: number
  opacity: number
  size: number
  displacement: number
}

export type MotionPreference = {
  reducedMotion: boolean
  pointerCapability: boolean
  visibility: boolean
}

export type ParticleFieldState = 'static' | 'loading' | 'active' | 'paused' | 'fallback' | 'disposed'

export type SocialDestination = {
  label: string
  destination: string
  status: 'verified' | 'placeholder'
}

export const footerUtilityItems: FooterNavigationItem[] = [
  { label: 'Privacy (placeholder)', destination: 'unconfigured:privacy', group: 'legal', status: 'placeholder' },
  { label: 'Terms (placeholder)', destination: 'unconfigured:terms', group: 'legal', status: 'placeholder' },
  { label: 'Back to Top', destination: '#home', group: 'return', status: 'verified' },
]

export const footerSocialItems: SocialDestination[] = [
  { label: 'LinkedIn', destination: 'unconfigured:linkedin', status: 'placeholder' },
  { label: 'YouTube', destination: 'unconfigured:youtube', status: 'placeholder' },
]

export const footerWordmark: Wordmark = {
  text: 'INFORVERSE',
  accessibleName: 'INFORVERSE',
  visualMode: 'animated',
}

export const footerCopyright = '© 2026 INFORVERSE'

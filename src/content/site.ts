export type PageSection = {
  id: string
  navigationLabel: string
  heading: string
  eyebrow?: string
  body: string
  callToAction?: string
}

export type HeaderDestination = {
  label: 'Home' | 'Services' | 'Solutions' | 'About' | 'Insights'
  destination: string
  order: number
  active: boolean
}

export type NavigationItem = Omit<HeaderDestination, 'active'>

export type HeroContent = {
  brandStatement: string
  headline: string
  emphasizedPhrase: string
  supportingCopy: string
}

export type HeroAction = {
  label: 'Explore Our Services' | 'Get in Touch'
  destination: string
  role: 'primary-hero' | 'header-contact'
}

export const heroContent: HeroContent = {
  brandStatement: 'INNOVATE · ORCHESTRATE · TRANSFORM',
  headline: 'Enterprise Solutions for a Connected Future',
  emphasizedPhrase: 'Connected Future',
  supportingCopy:
    'Expert consulting and digital asset orchestration to power your business transformation.',
}

export const heroPrimaryAction: HeroAction = {
  label: 'Explore Our Services',
  destination: '#services',
  role: 'primary-hero',
}

export const headerContactAction: HeroAction = {
  label: 'Get in Touch',
  destination: '#contact',
  role: 'header-contact',
}

export type Service = {
  name: string
  description: string
  icon: string
  category: 'ERP Support' | 'Digital Asset Orchestration'
}

export type ArchitectureComponent = {
  name: string
  role: string
  category: 'Source' | 'Payment' | 'Orchestration' | 'Capability' | 'Evidence'
}

export type FAQItem = {
  id: string
  question: string
  answer: string
}

export type CredibilityPlaceholder = {
  section: 'testimonial' | 'partner' | 'insight' | 'certification'
  label: string
  status: 'Placeholder' | 'Draft'
}

export const navigation: NavigationItem[] = [
  { label: 'Home', destination: '#home', order: 1 },
  { label: 'Services', destination: '#services', order: 2 },
  { label: 'Solutions', destination: '#solutions', order: 3 },
  { label: 'About', destination: '#about', order: 4 },
  { label: 'Insights', destination: '#insights', order: 5 },
]

export const erpServices: Service[] = [
  {
    name: 'EAM Management',
    description: 'Maximize asset performance with intelligent management.',
    icon: 'settings',
    category: 'ERP Support',
  },
  {
    name: 'Infor Upgrades and Migration',
    description: 'Seamless upgrades for future-ready operations.',
    icon: 'upload',
    category: 'ERP Support',
  },
  {
    name: 'Data Migration and Master Data Management',
    description: 'Trusted data. Greater insights.',
    icon: 'database',
    category: 'ERP Support',
  },
  {
    name: 'ERP Admin Management',
    description: 'Reliable administration and ongoing support.',
    icon: 'shield',
    category: 'ERP Support',
  },
]

export const digitalServices: Service[] = [
  {
    name: 'Wallet Orchestration',
    description: 'Wallet provisioning, policy enforcement, signing integration, and transaction monitoring.',
    icon: 'wallet',
    category: 'Digital Asset Orchestration',
  },
  {
    name: 'Liquidity Orchestration',
    description: 'Fiat balances, token balances, liquidity positions, and funding requirements.',
    icon: 'droplets',
    category: 'Digital Asset Orchestration',
  },
  {
    name: 'Settlement Orchestration',
    description: 'Payment instructions, transaction execution, confirmation, and settlement evidence.',
    icon: 'route',
    category: 'Digital Asset Orchestration',
  },
  {
    name: 'Ledger Reconciliation',
    description: 'Bank ledger, internal ledger, and on-chain reconciliation, exceptions, and audit trails.',
    icon: 'scan',
    category: 'Digital Asset Orchestration',
  },
]

export const architectureComponents: ArchitectureComponent[] = [
  { name: 'Banking Systems', role: 'Source accounts and ledger records', category: 'Source' },
  { name: 'Fiat & Payment Infrastructure', role: 'Payment initiation and confirmation', category: 'Payment' },
  { name: 'Enterprise Orchestration', role: 'Policies, workflows, and control', category: 'Orchestration' },
  { name: 'Wallet, Liquidity & Settlement', role: 'Operational digital asset capabilities', category: 'Capability' },
  { name: 'Ledger Reconciliation & Audit Evidence', role: 'Exceptions, matching, and traceability', category: 'Evidence' },
]

export const faqItems: FAQItem[] = [
  {
    id: 'erp-support',
    question: 'How does INFORVERSE support ERP environments?',
    answer: 'INFORVERSE supports enterprise asset management, Infor upgrades and migration, data and master data management, and ERP administration.',
  },
  {
    id: 'digital-orchestration',
    question: 'What is digital asset orchestration?',
    answer: 'It coordinates wallet, liquidity, settlement, and reconciliation workflows across banking, payment, and ledger systems.',
  },
  {
    id: 'wallet',
    question: 'What does wallet orchestration cover?',
    answer: 'Wallet provisioning, policy enforcement, signing integration, and transaction monitoring.',
  },
  {
    id: 'liquidity',
    question: 'How is liquidity visibility managed?',
    answer: 'Liquidity orchestration brings fiat and token balances, positions, and funding requirements into an operational view.',
  },
  {
    id: 'settlement',
    question: 'How does settlement orchestration work?',
    answer: 'It organizes payment instructions, execution, confirmation, and retained settlement evidence.',
  },
  {
    id: 'reconciliation',
    question: 'What can ledger reconciliation include?',
    answer: 'Bank ledger, internal ledger, and on-chain matching, exception handling, and audit trails.',
  },
  {
    id: 'integration',
    question: 'Can orchestration support enterprise integration?',
    answer: 'The architecture is designed to connect enterprise systems, banking infrastructure, payment services, wallets, and reconciliation records.',
  },
]

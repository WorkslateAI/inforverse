import privacyMarkdown from './privacy.md?raw'
import termsMarkdown from './terms.md?raw'

export type LegalDocument = {
  id: 'privacy' | 'terms'
  label: string
  title: string
  markdown: string
}

export const legalDocuments: LegalDocument[] = [
  {
    id: 'privacy',
    label: 'Privacy',
    title: 'Privacy Policy',
    markdown: privacyMarkdown,
  },
  {
    id: 'terms',
    label: 'Terms',
    title: 'Terms of Use',
    markdown: termsMarkdown,
  },
]

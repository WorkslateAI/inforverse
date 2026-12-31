import { useState } from 'react'
import { legalDocuments, type LegalDocument } from '../../content/legal'
import { footerUtilityItems } from './footer-content'
import LegalDialog from './LegalDialog'

export default function FooterNavigation() {
  const [openDocument, setOpenDocument] = useState<LegalDocument | null>(null)

  return (
    <div className="footer-utility-links">
      <div className="footer-legal-links">
        {footerUtilityItems
          .filter((item) => item.group === 'legal')
          .map((item) => {
            const doc = legalDocuments.find((entry) => `legal:${entry.id}` === item.destination)
            return (
              <button
                className="footer-legal-link"
                key={item.label}
                type="button"
                onClick={() => doc && setOpenDocument(doc)}
              >
                {item.label}
              </button>
            )
          })}
      </div>
      {footerUtilityItems
        .filter((item) => item.group === 'return')
        .map((item) => (
          <a className="footer-back-to-top" href={item.destination} key={item.label}>
            {item.label} <span aria-hidden="true">↑</span>
          </a>
        ))}
      {openDocument && <LegalDialog document={openDocument} onClose={() => setOpenDocument(null)} />}
    </div>
  )
}

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { LegalDocument } from '../../content/legal'
import MarkdownContent from './MarkdownContent'

type LegalDialogProps = {
  document: LegalDocument
  onClose: () => void
}

export default function LegalDialog({ document: doc, onClose }: LegalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (typeof dialog.showModal === 'function') {
      dialog.showModal()
    } else {
      dialog.setAttribute('open', '')
    }
    return () => {
      if (dialog.open && typeof dialog.close === 'function') dialog.close()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="legal-dialog"
      aria-label={doc.title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="legal-dialog-header">
        <h2>{doc.title}</h2>
        <button type="button" className="legal-dialog-close" onClick={onClose} aria-label={`Close ${doc.title}`}>
          <X aria-hidden="true" />
        </button>
      </div>
      <div className="legal-dialog-body">
        <MarkdownContent markdown={doc.markdown} />
      </div>
    </dialog>
  )
}

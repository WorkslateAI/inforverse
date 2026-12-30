import { footerSocialItems } from './footer-content'

export default function FooterSocialLinks() {
  return (
    <div className="footer-socials" role="group" aria-label="Social destinations">
      <span className="footer-socials-label">Connect</span>
      <ul>
        {footerSocialItems.map((item) => (
          <li key={item.label}>
            {item.status === 'verified' ? (
              <a href={item.destination} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ) : (
              <span className="footer-placeholder">{item.label} (placeholder)</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

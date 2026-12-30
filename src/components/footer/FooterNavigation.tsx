import { footerUtilityItems } from './footer-content'

export default function FooterNavigation() {
  return (
    <div className="footer-utility-links">
      <div className="footer-legal-links">
        {footerUtilityItems
          .filter((item) => item.group === 'legal')
          .map((item) => (
            <span className="footer-placeholder" key={item.label}>
              {item.label}
            </span>
          ))}
      </div>
      {footerUtilityItems
        .filter((item) => item.group === 'return')
        .map((item) => (
          <a className="footer-back-to-top" href={item.destination} key={item.label}>
            {item.label} <span aria-hidden="true">↑</span>
          </a>
        ))}
    </div>
  )
}

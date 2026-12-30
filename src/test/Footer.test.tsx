import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Footer from '../components/layout/Footer'

describe('footer', () => {
  it('renders the accessible wordmark and only the Back to Top footer link', () => {
    render(<Footer />)

    expect(screen.getByRole('img', { name: 'INFORVERSE' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to Top' })).toHaveAttribute('href', '#home')
    expect(screen.queryByRole('navigation', { name: 'Footer navigation' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Home|Services|Solutions|About|Insights|Contact/ })).not.toBeInTheDocument()
    expect(screen.getByText('© 2026 INFORVERSE')).toBeInTheDocument()
  })

  it('identifies unverified legal and social destinations without rendering dead links', () => {
    render(<Footer />)

    expect(screen.getByText('Privacy (placeholder)')).toBeInTheDocument()
    expect(screen.getByText('Terms (placeholder)')).toBeInTheDocument()
    expect(screen.getByText('LinkedIn (placeholder)')).toBeInTheDocument()
    expect(screen.getByText('YouTube (placeholder)')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Privacy|Terms|LinkedIn|YouTube/ })).not.toBeInTheDocument()
  })

  it('shows the complete static wordmark immediately when reduced motion is preferred', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query) =>
        ({
          matches: query === '(prefers-reduced-motion: reduce)',
          media: query,
          onchange: null,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
          addListener: vi.fn(),
          removeListener: vi.fn(),
          dispatchEvent: vi.fn(),
        }) as MediaQueryList,
    )

    render(<Footer />)

    expect(screen.getByRole('img', { name: 'INFORVERSE' })).toBeVisible()
    expect(document.querySelector('.footer-particle-canvas')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to Top' })).toHaveAttribute('href', '#home')
  })
})

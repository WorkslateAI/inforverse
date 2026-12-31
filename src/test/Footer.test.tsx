import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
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

  it('renders legal documents in a dialog and keeps unverified socials as placeholders', async () => {
    const user = userEvent.setup()
    render(<Footer />)

    await user.click(screen.getByRole('button', { name: 'Privacy' }))
    const dialog = screen.getByRole('dialog', { name: 'Privacy Policy' })
    expect(dialog).toBeInTheDocument()
    expect(within(dialog).getAllByText(/INFORVERSE CONSULTING INC\./).length).toBeGreaterThan(0)
    await user.click(within(dialog).getByRole('button', { name: 'Close Privacy Policy' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Terms' }))
    expect(screen.getByRole('dialog', { name: 'Terms of Use' })).toBeInTheDocument()
    await user.keyboard('{Escape}')

    expect(screen.getByText('LinkedIn (placeholder)')).toBeInTheDocument()
    expect(screen.getByText('YouTube (placeholder)')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /LinkedIn|YouTube/ })).not.toBeInTheDocument()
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

import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from '../App'

describe('INFORVERSE page', () => {
  it('uses reference headline lines and a detailed pure-vector globe', () => {
    const { container } = render(<App />)
    expect(Array.from(container.querySelectorAll('.hero-headline-line'), (line) => line.textContent?.trim())).toEqual([
      'Enterprise', 'Solutions for a', 'Connected Future',
    ])
    expect(screen.getByRole('link', { name: 'Scroll' })).toHaveAttribute('href', '#services')
    expect(container.querySelector('.scroll-mouse')).toBeInTheDocument()
    const visual = container.querySelector('.connected-world-visual')!
    expect(visual.querySelectorAll('image, foreignObject')).toHaveLength(0)
    expect(visual.querySelector('[data-land="north-america"]')).toBeInTheDocument()
    expect(visual.querySelector('[data-land="south-america"]')).toBeInTheDocument()
    expect(visual.querySelectorAll('.network-route').length).toBeGreaterThanOrEqual(8)
    expect(visual.querySelectorAll('.city-light').length).toBeGreaterThan(200)
  })

  it('renders the approved hero content, brand, visual, and primary service action', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: 'INFORVERSE home' })).toBeInTheDocument()
    expect(screen.getByText('INNOVATE · ORCHESTRATE · TRANSFORM')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Enterprise Solutions for a Connected Future' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Expert consulting and digital asset orchestration to power your business transformation.',
      ),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Explore Our Services' })).toHaveAttribute(
      'href',
      '#services',
    )
    expect(screen.getByRole('link', { name: 'Scroll' })).toHaveAttribute('href', '#services')
    expect(screen.queryByRole('link', { name: 'Discover Our Solutions' })).not.toBeInTheDocument()
    expect(document.querySelector('.connected-world-visual')).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders only the five primary header destinations and identifies Home as current', () => {
    render(<App />)
    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' })
    const destinations = [
      ['Home', '#home'],
      ['Services', '#services'],
      ['Solutions', '#solutions'],
      ['About', '#about'],
      ['Insights', '#insights'],
    ]

    for (const [label, destination] of destinations) {
      expect(within(navigation).getByRole('link', { name: label })).toHaveAttribute(
        'href',
        destination,
      )
    }

    expect(within(navigation).queryByRole('link', { name: 'Contact' })).not.toBeInTheDocument()
    expect(within(navigation).getByRole('link', { name: 'Home' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(screen.getByRole('link', { name: 'Get in Touch' })).toHaveAttribute('href', '#contact')
  })

  it('keeps hero copy and actions available with reduced motion enabled', () => {
    const matchMedia = vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => true,
    } as MediaQueryList)

    try {
      render(<App />)
      expect(
        screen.getByRole('heading', { name: 'Enterprise Solutions for a Connected Future' }),
      ).toBeVisible()
      expect(screen.getByRole('link', { name: 'Explore Our Services' })).toBeVisible()
    } finally {
      matchMedia.mockRestore()
    }
  })

  it('keeps the hero message and action available without the decorative visual', () => {
    const { container } = render(<App />)
    container.querySelector('.connected-world-visual')?.remove()

    expect(
      screen.getByRole('heading', { name: 'Enterprise Solutions for a Connected Future' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Explore Our Services' })).toHaveAttribute(
      'href',
      '#services',
    )
  })

  it('opens the mobile navigation and closes it with Escape', async () => {
    const user = userEvent.setup()
    render(<App />)
    const menuButton = screen.getByRole('button', { name: 'Open navigation' })

    await user.click(menuButton)
    expect(screen.getByRole('button', { name: 'Close navigation' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    await user.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'Open navigation' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })

  it('opens and closes FAQ answers with accessible state', async () => {
    const user = userEvent.setup()
    render(<App />)
    const button = screen.getByRole('button', { name: /What is digital asset orchestration/i })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
  })
})

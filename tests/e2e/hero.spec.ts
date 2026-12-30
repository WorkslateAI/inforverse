import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('hero presents the approved content and reaches Services', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')

  await expect(page.getByRole('link', { name: 'INFORVERSE home' })).toBeVisible()
  await expect(page.getByText('INNOVATE · ORCHESTRATE · TRANSFORM')).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Enterprise Solutions for a Connected Future' }),
  ).toBeVisible()
  await expect(
    page.getByText(
      'Expert consulting and digital asset orchestration to power your business transformation.',
    ),
  ).toBeVisible()
  await expect(page.locator('.connected-world-visual')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Discover Our Solutions' })).toHaveCount(0)

  const action = page.getByRole('link', { name: 'Explore Our Services' })
  await expect(action).toHaveAttribute('href', '#services')
  await action.click()
  await expect(page.locator('#services')).toBeInViewport()
})

test('header destinations work by keyboard and distinguish the contact action', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  const navigation = page.getByRole('navigation', { name: 'Primary navigation' })
  const destinations = [
    ['Home', '#home'],
    ['Services', '#services'],
    ['Solutions', '#solutions'],
    ['About', '#about'],
    ['Insights', '#insights'],
  ] as const

  for (const [label, destination] of destinations) {
    await expect(navigation.getByRole('link', { name: label })).toHaveAttribute('href', destination)
    await expect(page.locator(destination)).toHaveCount(1)
  }

  await expect(navigation.getByRole('link', { name: 'Contact' })).toHaveCount(0)
  await expect(navigation.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')

  const services = navigation.getByRole('link', { name: 'Services' })
  await services.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#services')).toBeInViewport()

  const contact = page.getByRole('link', { name: 'Get in Touch' })
  await expect(contact).toHaveAttribute('href', '#contact')
  await contact.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#contact')).toBeInViewport()
})

test('hero stacks without overflow at supported viewport widths with reduced motion', async ({ page }, testInfo) => {
  test.setTimeout(60_000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)

  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await expect(
      page.getByRole('heading', { name: 'Enterprise Solutions for a Connected Future' }),
    ).toBeVisible()
    await expect(page.getByRole('link', { name: 'Explore Our Services' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Scroll', exact: true })).toBeVisible()

    await expect.poll(() => page.locator('.connected-world-visual').evaluate((visual) => visual.getBoundingClientRect().right)).toBeLessThanOrEqual(width + 1)
    const layout = await page.evaluate(() => {
      const content = document.querySelector('.hero-content')?.getBoundingClientRect()
      const visual = document.querySelector('.connected-world-visual')?.getBoundingClientRect()
      return {
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        contentBottom: content?.bottom ?? 0,
        visualLeft: visual?.left ?? 0,
        visualTop: visual?.top ?? 0,
        visualRight: visual?.right ?? 0,
      }
    })
    expect(layout.overflow).toBe(false)
    expect(layout.visualLeft).toBeGreaterThanOrEqual(-1)
    expect(layout.visualRight).toBeLessThanOrEqual(width + 1)
    if (width <= 800) expect(layout.visualTop).toBeGreaterThanOrEqual(layout.contentBottom)
    await page.screenshot({ path: testInfo.outputPath(`hero-${width}.png`) })
  }
})

test('mobile menu exposes and closes its destinations', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  const menuButton = page.getByRole('button', { name: 'Open navigation' })
  await menuButton.click()
  await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Get in Touch' })).toBeVisible()

  await page.getByRole('navigation', { name: 'Primary navigation' })
    .getByRole('link', { name: 'Services' })
    .click()
  await expect(page.getByRole('button', { name: 'Open navigation' })).toHaveAttribute(
    'aria-expanded',
    'false',
  )
})

test('hero copy and action remain usable if the decorative visual is unavailable', async ({ page }) => {
  await page.goto('/')
  await page.locator('.connected-world-visual').evaluate((visual) => visual.remove())

  await expect(
    page.getByRole('heading', { name: 'Enterprise Solutions for a Connected Future' }),
  ).toBeVisible()
  await expect(page.getByRole('link', { name: 'Explore Our Services' })).toHaveAttribute(
    'href',
    '#services',
  )
})

test('scaled reference frame keeps the desktop geometry and pure SVG detail', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Native reference frame uses desktop device scale')
  await page.setViewportSize({ width: 1024, height: 530 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const bounds = await page.locator('.hero-content').boundingBox()
  expect(bounds!.x).toBeCloseTo(40, 0)
  const header = await page.locator('.site-header').boundingBox()
  expect(bounds!.y).toBeCloseTo(Math.max(113.6, header!.height + 24), 0)
  await expect(page.locator('.hero-headline-line')).toHaveText([
    'Enterprise', 'Solutions for a', 'Connected Future',
  ])
  const action = await page.getByRole('link', { name: 'Explore Our Services' }).boundingBox()
  const copy = await page.locator('.hero-copy').boundingBox()
  expect(action!.y).toBeGreaterThanOrEqual(copy!.y + copy!.height + 16)
  expect(action!.y + action!.height).toBeLessThanOrEqual(430)
  const cue = await page.getByRole('link', { name: 'Scroll', exact: true }).boundingBox()
  expect(Math.abs(cue!.x + cue!.width / 2 - 510)).toBeLessThanOrEqual(3)
  await expect(page.locator('.connected-world-visual image')).toHaveCount(0)
  await expect(page.locator('[data-land="north-america"]')).toHaveCount(1)
  expect(await page.locator('.network-route').count()).toBeGreaterThanOrEqual(8)
  await page.screenshot({ path: testInfo.outputPath('hero-native-1024.png') })
})

test('header remains opaque after keyboard navigation beyond observed sections', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.getByRole('button', { name: /What is digital asset orchestration/ }).focus()
  await expect(page.locator('.site-header')).not.toHaveClass(/at-home/)
  await expect(page.locator('.site-header')).toHaveCSS('background-color', 'rgba(2, 15, 32, 0.96)')
})

test('hero and header have no serious accessibility violations in static or animated modes', async ({ page }) => {
  test.setTimeout(90_000)
  for (const reducedMotion of ['reduce', 'no-preference'] as const) {
    await page.emulateMedia({ reducedMotion })
    for (const width of [320, 1024]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/')
      await page.evaluate(() => document.fonts.ready)
      const results = await new AxeBuilder({ page }).include('.site-header').include('.hero').analyze()
      expect(results.violations.filter((item) => item.impact === 'serious' || item.impact === 'critical')).toEqual([])
    }
  }
})

test('site density is 80 percent with readable copy and accessible controls', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const density = await page.evaluate(() => ({
    scale: getComputedStyle(document.documentElement).getPropertyValue('--site-scale').trim(),
    rootFont: parseFloat(getComputedStyle(document.documentElement).fontSize),
    headlineFont: parseFloat(getComputedStyle(document.querySelector('h1')!).fontSize),
    copyFont: parseFloat(getComputedStyle(document.querySelector('.hero-copy')!).fontSize),
  }))
  expect(density.scale).toBe('0.8')
  expect(density.rootFont).toBeCloseTo(12.8, 1)
  expect(density.headlineFont).toBeCloseTo(44, 1)
  expect(density.copyFont).toBeGreaterThanOrEqual(16)
  for (const selector of ['.primary-hero', '.header-contact']) {
    expect((await page.locator(selector).boundingBox())!.height).toBeGreaterThanOrEqual(44)
  }
  await expect(page.locator('.hero')).toHaveCSS('width', '1024px')
})

test('header fits the intact logo and aligns navigation across viewport sizes', async ({ page }, testInfo) => {
  test.setTimeout(60_000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  for (const width of [320, 375, 768, 801, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
    const logo = page.locator('.brand img')
    await expect(logo).toHaveAttribute('width', '195')
    await expect(logo).toHaveAttribute('height', '87')
    await expect(logo).toHaveCSS('position', 'static')
    const { image, header, brand } = await page.evaluate(() => {
      const bounds = (selector: string) => {
        const rect = document.querySelector(selector)!.getBoundingClientRect()
        return { x: rect.x, y: rect.y, width: rect.width, height: rect.height }
      }
      return { image: bounds('.brand img'), header: bounds('.site-header'), brand: bounds('.brand') }
    })
    expect(image!.width / image!.height).toBeCloseTo(195 / 87, 2)
    expect(image!.x).toBeCloseTo(brand!.x, 0)
    expect(image!.y).toBeCloseTo(brand!.y, 0)
    expect(image!.width).toBeCloseTo(brand!.width, 0)
    expect(image!.height).toBeCloseTo(brand!.height, 0)
    expect(image!.y - header!.y).toBeGreaterThanOrEqual(8)
    expect(header!.y + header!.height - image!.y - image!.height).toBeGreaterThanOrEqual(8)
    const content = await page.locator('.hero-content').boundingBox()
    expect(content!.y).toBeGreaterThanOrEqual(header!.y + header!.height + 16)
    const control = page.locator(width <= 800 ? '.menu-button' : '.header-contact')
    const bounds = await control.boundingBox()
    expect(Math.abs(bounds!.y + bounds!.height / 2 - header!.y - header!.height / 2)).toBeLessThanOrEqual(1)
    if (width <= 800) {
      await control.click()
      const menu = await page.locator('#primary-navigation').boundingBox()
      expect(menu!.y).toBeCloseTo(header!.y + header!.height, 0)
      await page.keyboard.press('Escape')
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false)
    if (testInfo.project.name === 'desktop' && [320, 1024, 1440].includes(width)) {
      await page.screenshot({ path: testInfo.outputPath(`header-logo-${width}.png`) })
    }
  }
})

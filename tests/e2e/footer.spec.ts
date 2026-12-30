import { test, expect } from '@playwright/test'

test('desktop footer keeps the wordmark dominant and destinations valid', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === 'mobile', 'Desktop wordmark measurement')
  await page.goto('/')

  const footer = page.locator('footer')
  await expect(footer).toBeVisible()
  const wordmark = page.getByRole('img', { name: 'INFORVERSE' })
  await expect(wordmark).toBeVisible()
  const widthRatio = await wordmark.evaluate((element) => {
    const footerElement = element.closest('footer')
    const visualWordmark = element.querySelector('.footer-wordmark')
    if (!footerElement || !visualWordmark) return 0
    const footerStyle = getComputedStyle(footerElement)
    const availableWidth =
      footerElement.clientWidth -
      parseFloat(footerStyle.paddingLeft) -
      parseFloat(footerStyle.paddingRight)
    const range = document.createRange()
    range.selectNodeContents(visualWordmark)
    return range.getBoundingClientRect().width / availableWidth
  })
  expect(widthRatio).toBeGreaterThanOrEqual(0.7)
  expect(widthRatio).toBeLessThanOrEqual(0.95)

  await expect(page.getByRole('link', { name: 'Back to Top' })).toHaveAttribute('href', '#home')
  await expect(footer.getByRole('navigation', { name: 'Footer navigation' })).toHaveCount(0)
  await expect(footer.getByRole('link', { name: /Home|Services|Solutions|About|Insights|Contact/ })).toHaveCount(0)
  await expect(page.getByText('LinkedIn (placeholder)')).toBeVisible()
  await expect(page.getByText('YouTube (placeholder)')).toBeVisible()
  await expect(page.getByRole('link', { name: /LinkedIn|YouTube|Privacy|Terms/ })).toHaveCount(0)
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  )
  expect(overflow).toBe(false)
})

test('wordmark reveal remains stable after repeatedly entering the footer', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === 'mobile', 'Pointer and reveal behavior is desktop-specific')
  await page.goto('/')

  const footer = page.locator('footer')
  const letters = page.locator('.footer-wordmark-letter')
  await footer.scrollIntoViewIfNeeded()
  await expect(page.getByRole('img', { name: 'INFORVERSE' })).toBeVisible()
  await expect(letters).toHaveCount(10)
  await page.waitForTimeout(800)
  const firstOpacity = Number(await letters.first().evaluate((element) => getComputedStyle(element).opacity))
  const lastOpacity = Number(await letters.last().evaluate((element) => getComputedStyle(element).opacity))
  expect(firstOpacity).toBeGreaterThanOrEqual(lastOpacity)

  await page.evaluate(() => window.scrollTo(0, 0))
  await footer.scrollIntoViewIfNeeded()
  await expect(letters).toHaveCount(10)
  await expect(page.locator('.footer-particle-canvas')).toBeAttached()
})

test('mobile footer preserves static content with reduced motion and at 320px', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/')

  const footer = page.locator('footer')
  await footer.scrollIntoViewIfNeeded()
  await expect(page.getByRole('img', { name: 'INFORVERSE' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Back to Top' })).toHaveAttribute('href', '#home')
  await expect(page.locator('.footer-particle-canvas')).toHaveCount(0)
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  )
  expect(overflow).toBe(false)
})

test('static dotted wordmark remains available when WebGL is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    const originalGetContext = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
      if (type.startsWith('webgl')) return null
      return originalGetContext.call(this, type, ...args)
    } as typeof HTMLCanvasElement.prototype.getContext
  })
  await page.goto('/')

  await page.locator('footer').scrollIntoViewIfNeeded()
  await expect(page.getByRole('img', { name: 'INFORVERSE' })).toBeVisible()
  await expect(page.getByText('LinkedIn (placeholder)')).toBeVisible()
})

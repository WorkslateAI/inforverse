import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('homepage has working hero CTAs and no horizontal overflow', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Enterprise Solutions/ })).toBeVisible()
  await page.getByRole('link', { name: /Explore Our Services/ }).click()
  await expect(page.locator('#services')).toBeInViewport()

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
  expect(overflow).toBe(false)
})

test('FAQ and navigation are keyboard accessible', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const faqButton = page.getByRole('button', { name: /What is digital asset orchestration/ })
  await faqButton.focus()
  await page.keyboard.press('Enter')
  await expect(faqButton).toHaveAttribute('aria-expanded', 'true')

  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations.filter((item) => item.impact === 'serious' || item.impact === 'critical')).toEqual([])
})

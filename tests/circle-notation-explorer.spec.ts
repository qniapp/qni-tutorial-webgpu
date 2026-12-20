import { expect, test } from '@playwright/test'

for (const width of [1280, 390, 320]) {
  test(`circle_notation explorer, 3pi/2 amplitude, and zero-amplitude phase work at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('https://js.withorbit.com/**', (route) => route.abort())
    await page.goto('/qni-tutorial-webgpu/circle_notation/', { waitUntil: 'load' })
    await page.waitForFunction(() => document.documentElement.dataset.mathjax === 'ready')

    // No magnitude-lime classes remain
    await expect(page.locator('main qubit-circle.magnitude-lime')).toHaveCount(0)

    // Zero-amplitude circle shows undefined phase "—"
    const zeroCircle = page.locator('main qubit-circle[data-amplitude="0"]').first()
    await expect(zeroCircle).toHaveAttribute('aria-label', /位相 —/)

    // 3pi/2 row has imaginary amplitude (-0.7071067811865476i -> -90.00°)
    const lastCircle = page.locator('main table').last().locator('qubit-circle').last()
    await expect(lastCircle).toHaveAttribute('data-amplitude', '-0.7071067811865476i')
    await expect(lastCircle).toHaveAttribute('aria-label', /-90\.00°/)

    // ComplexArgumentExplorer slider updates across all 4 quadrants
    const explorer = page.locator('complex-argument-explorer')
    await expect(explorer).toHaveCount(1)
    await expect(explorer.locator('[data-part="rad"]')).toHaveText('π/4 (45°)')
    await expect(explorer.locator('[data-part="deg"]')).toHaveText('+45°')

    const slider = explorer.locator('[data-part="slider"]')
    await slider.fill('270')
    await slider.dispatchEvent('input')
    await expect(explorer.locator('[data-part="rad"]')).toHaveText('3π/2 (270°)')
    await expect(explorer.locator('[data-part="deg"]')).toHaveText('-90°')

    await expect(page.locator('mjx-merror')).toHaveCount(0)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

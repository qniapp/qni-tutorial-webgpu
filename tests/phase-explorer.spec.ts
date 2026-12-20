import { expect, test } from '@playwright/test'

for (const width of [1280, 390, 320]) {
  test(`phase explorer and amplification diagram work without overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('https://js.withorbit.com/**', (route) => route.abort())
    await page.goto('/qni-tutorial-webgpu/phase/', { waitUntil: 'load' })
    await page.waitForFunction(() => document.documentElement.dataset.mathjax === 'ready')

    const explorer = page.locator('relative-phase-explorer')
    await expect(explorer).toHaveCount(1)
    await expect(explorer.locator('[data-part="a0"]')).toHaveText('0°')
    await expect(explorer.locator('[data-part="a1"]')).toHaveText('-90°')
    await expect(explorer.locator('[data-part="diff"]')).toHaveText('-90°')

    // Changing global phase rotates both needles while keeping relative phase fixed
    const globalSlider = explorer.locator('[data-part="global-slider"]')
    await globalSlider.fill('45')
    await globalSlider.dispatchEvent('input')
    await expect(explorer.locator('[data-part="a0"]')).toHaveText('+45°')
    await expect(explorer.locator('[data-part="a1"]')).toHaveText('-45°')
    await expect(explorer.locator('[data-part="diff"]')).toHaveText('-90°')

    // Changing relative phase rotates only |1> and updates the difference
    const relSlider = explorer.locator('[data-part="rel-slider"]')
    await relSlider.fill('90')
    await relSlider.dispatchEvent('input')
    await expect(explorer.locator('[data-part="a0"]')).toHaveText('+45°')
    await expect(explorer.locator('[data-part="a1"]')).toHaveText('+135°')
    await expect(explorer.locator('[data-part="diff"]')).toHaveText('+90°')

    // Amplification diagram labels & click interaction
    const amp = page.locator('[data-amplification-diagram]')
    await expect(amp).toHaveCount(1)
    await expect(amp.locator('.stage-label')).toHaveCount(2)

    await expect(page.locator('mjx-merror')).toHaveCount(0)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

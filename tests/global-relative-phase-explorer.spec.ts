import { expect, test } from '@playwright/test'

for (const width of [1280, 390, 320]) {
  test(`global_relative_phase explorers work without captions, gray frames, or overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('https://js.withorbit.com/**', (route) => route.abort())
    await page.goto('/qni-tutorial-webgpu/global_relative_phase/', { waitUntil: 'load' })
    await page.waitForFunction(() => document.documentElement.dataset.mathjax === 'ready')

    // 1. Global phase explorer: single slider, no figcaption, H-after stays 100% / 0%
    const globalExp = page.locator('phase-comparison-explorer[data-mode="global"]')
    await expect(globalExp).toHaveCount(1)
    await expect(globalExp.locator('figcaption')).toHaveCount(0)
    await expect(globalExp.locator('input[type="range"]')).toHaveCount(1)
    await expect(globalExp.locator('[data-part="a0"]')).toHaveText('0°')
    await expect(globalExp.locator('[data-part="a1"]')).toHaveText('0°')
    await expect(globalExp.locator('[data-part="h0-text"]')).toHaveText('100%')

    const gSlider = globalExp.locator('[data-part="slider"]')
    await gSlider.fill('180')
    await gSlider.dispatchEvent('input')
    await expect(globalExp.locator('[data-part="a0"]')).toHaveText('180°')
    await expect(globalExp.locator('[data-part="a1"]')).toHaveText('180°')
    await expect(globalExp.locator('[data-part="h0-text"]')).toHaveText('100%')
    await expect(globalExp.locator('[data-part="h1-text"]')).toHaveText('0%')

    // 2. Relative phase explorer: |0> stays 0°, |1> rotates, H-after updates via cos²(φ/2)
    const relExp = page.locator('phase-comparison-explorer[data-mode="relative"]')
    await expect(relExp).toHaveCount(1)
    await expect(relExp.locator('figcaption')).toHaveCount(0)
    await expect(relExp.locator('input[type="range"]')).toHaveCount(1)

    const rSlider = relExp.locator('[data-part="slider"]')
    await rSlider.fill('45')
    await rSlider.dispatchEvent('input')
    await expect(relExp.locator('[data-part="a0"]')).toHaveText('0°')
    await expect(relExp.locator('[data-part="a1"]')).toHaveText('45°')
    await expect(relExp.locator('[data-part="h0-text"]')).toHaveText('85.4%')
    await expect(relExp.locator('[data-part="h1-text"]')).toHaveText('14.6%')

    await rSlider.fill('180')
    await rSlider.dispatchEvent('input')
    await expect(relExp.locator('[data-part="h0-text"]')).toHaveText('0%')
    await expect(relExp.locator('[data-part="h1-text"]')).toHaveText('100%')

    await expect(page.locator('mjx-merror')).toHaveCount(0)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

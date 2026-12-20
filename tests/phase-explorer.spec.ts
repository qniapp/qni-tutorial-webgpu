import { expect, test } from '@playwright/test'

for (const width of [1280, 390, 320]) {
  test(`phase explorers and amplification diagram work without overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('https://js.withorbit.com/**', (route) => route.abort())
    await page.goto('/qni-tutorial-webgpu/phase/', { waitUntil: 'load' })
    await page.waitForFunction(() => document.documentElement.dataset.mathjax === 'ready')

    // Widget 1: Global phase only (rotates both needles together, diff stays -90°)
    const globalExp = page.locator('relative-phase-explorer[data-mode="global"]')
    await expect(globalExp).toHaveCount(1)
    await expect(globalExp.locator('figcaption')).toHaveCount(0)
    await expect(globalExp.locator('[data-part="a0"]')).toHaveText('0°')
    await expect(globalExp.locator('[data-part="a1"]')).toHaveText('-90°')
    await expect(globalExp.locator('[data-part="diff"]')).toHaveText('-90°')

    const globalSlider = globalExp.locator('[data-part="slider"]')
    await globalSlider.fill('45')
    await globalSlider.dispatchEvent('input')
    await expect(globalExp.locator('[data-part="a0"]')).toHaveText('+45°')
    await expect(globalExp.locator('[data-part="a1"]')).toHaveText('-45°')
    await expect(globalExp.locator('[data-part="diff"]')).toHaveText('-90°')

    // Widget 2: Relative phase only (rotates only |1>, diff updates)
    const relExp = page.locator('relative-phase-explorer[data-mode="relative"]')
    await expect(relExp).toHaveCount(1)
    await expect(relExp.locator('figcaption')).toHaveCount(0)
    await expect(relExp.locator('[data-part="a0"]')).toHaveText('0°')
    await expect(relExp.locator('[data-part="a1"]')).toHaveText('-90°')

    const relSlider = relExp.locator('[data-part="slider"]')
    await relSlider.fill('90')
    await relSlider.dispatchEvent('input')
    await expect(relExp.locator('[data-part="a0"]')).toHaveText('0°')
    await expect(relExp.locator('[data-part="a1"]')).toHaveText('+90°')
    await expect(relExp.locator('[data-part="diff"]')).toHaveText('+90°')

    // Amplification diagram labels & click interaction
    const amp = page.locator('[data-amplification-diagram]')
    await expect(amp).toHaveCount(1)
    await expect(amp.locator('.stage-label')).toHaveCount(2)

    await expect(page.locator('mjx-merror')).toHaveCount(0)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

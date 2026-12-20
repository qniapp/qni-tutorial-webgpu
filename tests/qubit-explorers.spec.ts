import { expect, test } from '@playwright/test'

for (const width of [1280, 390, 320]) {
  test(`qubit state explorers, phase-hidden circles, and bloch sphere fit without overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('https://js.withorbit.com/**', route => route.abort())
    await page.goto('/qni-tutorial-webgpu/qubit/', { waitUntil: 'load' })
    await page.waitForFunction(() => document.documentElement.dataset.mathjax === 'ready')

    // Phase needle hidden on intro qubit-circles
    const circles = page.locator('main qubit-circle')
    await expect(circles).toHaveCount(2)
    expect(await circles.evaluateAll(els => els.every(el => el.hasAttribute('data-hide-phase')))).toBe(true)

    // Probability line explorer (45-deg square)
    const prob = page.locator('qubit-state-explorer[data-mode="probability"]')
    await expect(prob).toHaveCount(1)
    await expect(prob.locator('[data-part="val-x"]')).toHaveText('0.50')
    await prob.locator('[data-part="slider"]').fill('80')
    await expect(prob.locator('[data-part="val-x"]')).toHaveText('0.80')
    await expect(prob.locator('[data-part="val-y"]')).toHaveText('0.20')

    // Amplitude unit circle explorer (negative amplitude still gives positive probability)
    const amp = page.locator('qubit-state-explorer[data-mode="amplitude"]')
    await expect(amp).toHaveCount(1)
    await amp.locator('[data-part="slider"]').fill('135')
    await expect(amp.locator('[data-part="val-x"]')).toHaveText('−0.71')
    await expect(amp.locator('[data-part="prob-x"]')).toHaveText('0.50')
    await expect(amp.locator('[data-part="val-y"]')).toHaveText('+0.71')

    // Bloch caption & 1-wire circuit
    await expect(page.locator('.bloch-caption')).toBeVisible()
    await expect(page.locator('main qni-webgpu-circuit')).toHaveAttribute('max-wire-count', '1')
    await expect(page.locator('mjx-merror')).toHaveCount(0)

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(scrollWidth).toBeLessThanOrEqual(width)
  })
}

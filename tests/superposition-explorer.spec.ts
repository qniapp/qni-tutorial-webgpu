import { expect, test } from '@playwright/test'

for (const width of [1280, 390, 320]) {
  test(`superposition circle explorer and phase-hidden circles fit without overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('https://js.withorbit.com/**', route => route.abort())
    await page.goto('/qni-tutorial-webgpu/superposition/', { waitUntil: 'load' })

    // All static qubit-circles hide phase needle and use blue (no magnitude-lime)
    const circles = page.locator('main qubit-circle')
    await expect(circles).toHaveCount(10)
    await expect(page.locator('main qubit-circle.magnitude-lime')).toHaveCount(0)
    const allHiddenPhase = await circles.evaluateAll(els =>
      els.every(el => el.hasAttribute('data-hide-phase')),
    )
    expect(allHiddenPhase).toBe(true)

    // Interactive circle explorer updates both discs and percentage readouts
    const explorer = page.locator('superposition-circle-explorer')
    await expect(explorer).toHaveCount(1)
    await expect(explorer.locator('[data-part="pct-0"]')).toHaveText('50%')
    await expect(explorer.locator('[data-part="pct-1"]')).toHaveText('50%')
    await explorer.locator('[data-part="slider"]').fill('80')
    await expect(explorer.locator('[data-part="pct-0"]')).toHaveText('80%')
    await expect(explorer.locator('[data-part="pct-1"]')).toHaveText('20%')
    const r0 = Number(await explorer.locator('[data-part="disc-0"]').getAttribute('r'))
    const r1 = Number(await explorer.locator('[data-part="disc-1"]').getAttribute('r'))
    expect(r0).toBeGreaterThan(r1)

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(scrollWidth).toBeLessThanOrEqual(width)
  })
}

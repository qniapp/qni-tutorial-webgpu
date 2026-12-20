import { expect, test } from '@playwright/test'

for (const width of [1280, 390, 320]) {
  test(`amplitude_probability Flexoki explorers work without overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('https://js.withorbit.com/**', (route) => route.abort())
    await page.goto('/qni-tutorial-webgpu/amplitude_probability/', { waitUntil: 'load' })
    await page.waitForFunction(() => document.documentElement.dataset.mathjax === 'ready')

    // 1. AmplitudeRadiusExplorer: no spoiler hint, r = 0.5 -> 25%
    const radiusExp = page.locator('amplitude-radius-explorer')
    await expect(radiusExp).toHaveCount(1)
    await expect(radiusExp.locator('[data-one-prob]')).toHaveText('25%')
    await radiusExp.locator('[data-radius-input]').fill('1')
    await radiusExp.locator('[data-radius-input]').dispatchEvent('input')
    await expect(radiusExp.locator('[data-one-prob]')).toHaveText('100%')

    // 2. ComplexPlaneExplorer: 1-deg step, length 0 -> undefined angle "—", 270 deg no label collision
    const planeExp = page.locator('figure[data-complex-plane]')
    await expect(planeExp).toHaveCount(1)
    await expect(planeExp.locator('[data-angle]')).toHaveAttribute('step', '1')
    await expect(planeExp.locator('[data-prob]')).toHaveText('25%')

    await planeExp.locator('[data-radius]').fill('0')
    await planeExp.locator('[data-radius]').dispatchEvent('input')
    await expect(planeExp.locator('[data-angle-label]')).toHaveText('—')

    await planeExp.locator('[data-radius]').fill('0.5')
    await planeExp.locator('[data-radius]').dispatchEvent('input')
    await planeExp.locator('[data-angle]').fill('270')
    await planeExp.locator('[data-angle]').dispatchEvent('input')
    await expect(planeExp.locator('[data-prob]')).toHaveText('25%')

    // 3. RyExplorer: theta = pi/3 -> 75% / 25%
    const ryExp = page.locator('ry-explorer')
    await expect(ryExp).toHaveCount(1)
    await expect(ryExp.locator('[data-angle-label]')).toHaveText('π/3')
    await expect(ryExp.locator('[data-zero-prob]')).toHaveText('75%')
    await expect(ryExp.locator('[data-one-prob]')).toHaveText('25%')

    await expect(page.locator('mjx-merror')).toHaveCount(0)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

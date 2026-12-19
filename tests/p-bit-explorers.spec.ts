import { expect, test } from '@playwright/test'

for (const width of [1280, 390, 320]) {
  test(`p_bit explorers, measurement lab, and figure fit without overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('https://js.withorbit.com/**', route => route.abort())
    await page.goto('/qni-tutorial-webgpu/p_bit/', { waitUntil: 'load' })

    // Figure 1: coin probability explorer (slider updates both values)
    const coin = page.locator('probability-line-explorer[data-mode="coin"]')
    await expect(coin).toHaveCount(1)
    await expect(coin.locator('[data-part="val-x"]')).toHaveText('50%')
    await expect(coin.locator('[data-part="val-y"]')).toHaveText('50%')
    await coin.locator('[data-part="slider"]').fill('70')
    await expect(coin.locator('[data-part="val-x"]')).toHaveText('70%')
    await expect(coin.locator('[data-part="val-y"]')).toHaveText('30%')
    await expect(coin.locator('figcaption')).toContainText('100%')

    // Measurement & NOT flip lab
    const lab = page.locator('probabilistic-bit-lab')
    await expect(lab).toHaveCount(1)
    await expect(lab.locator('[data-part="p0"]')).toHaveText('60%')
    await expect(lab.locator('[data-part="p1"]')).toHaveText('40%')
    await lab.locator('[data-part="flip"]').click()
    await expect(lab.locator('[data-part="p0"]')).toHaveText('40%')
    await expect(lab.locator('[data-part="p1"]')).toHaveText('60%')
    await lab.locator('[data-measure="1"]').click()
    await expect(lab.locator('[data-part="trials"]')).toHaveText('合計 1 回')
    await expect(lab.locator('[data-part="last"]')).toHaveText(/^[01]$/)
    await lab.locator('[data-measure="100"]').click()
    await expect(lab.locator('[data-part="trials"]')).toHaveText('合計 101 回')
    await lab.locator('[data-part="reset"]').click()
    await expect(lab.locator('[data-part="trials"]')).toHaveText('合計 0 回')

    // Figure 2: classical vs probabilistic bit explorer
    const comp = page.locator('probability-line-explorer[data-mode="comparison"]')
    await expect(comp).toHaveCount(1)
    await expect(comp.locator('[data-part="val-x"]')).toHaveText('60%')
    await expect(comp.locator('[data-part="val-y"]')).toHaveText('40%')
    await comp.locator('[data-part="slider"]').fill('100')
    await expect(comp.locator('[data-part="val-x"]')).toHaveText('100%')
    await expect(comp.locator('[data-part="val-y"]')).toHaveText('0%')

    // Figure 3: prose-width <text> SVG loaded and does not exceed prose column
    const fig3 = page.locator('main img[src$="probability_data_encoding.svg"]')
    await expect(fig3).toHaveCount(1)
    const imgOk = await fig3.evaluate(el => {
      const img = el as HTMLImageElement
      return img.complete && img.naturalWidth > 0
    })
    expect(imgOk).toBe(true)

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    expect(scrollWidth).toBeLessThanOrEqual(width)
  })
}

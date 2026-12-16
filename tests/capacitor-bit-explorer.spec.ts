import { expect, test } from '@playwright/test'

for (const width of [320, 390, 768, 1440]) {
  test(`capacitor charge determines the bit without overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/qni-tutorial-webgpu/')
    const explorer = page.locator('capacitor-bit-explorer')
    const slider = explorer.getByRole('slider', { name: '電荷量', exact: true })
    await expect(slider).toHaveValue('30')
    await expect(explorer.locator('[data-digit]')).toHaveText('0')
    await expect(slider).toHaveAttribute('aria-valuetext', '電荷量 30%、ビットの値 0')
    for (const value of ['0', '49.9', '50', '50.1', '100', '30']) {
      await slider.fill(value)
      const bit = Number(value) >= 50 ? '1' : '0'
      await expect(explorer).toHaveAttribute('data-bit', bit)
      await expect(explorer.locator('[data-digit]')).toHaveText(bit)
      await expect(explorer.locator('[data-amount]')).toHaveText(value)
      await expect(slider).toHaveAttribute('aria-valuetext', `電荷量 ${value}%、ビットの値 ${bit}`)
      await expect(explorer.locator('output')).toHaveText(`電荷量 ${value}%、ビットの値 ${bit}`)
      await expect(explorer.locator('[data-field]')).toHaveAttribute('opacity', String(Number(value) / 100))
    }
    await slider.fill('49.9')
    await slider.focus()
    await page.keyboard.press('ArrowRight')
    await expect(slider).toHaveValue('50')
    await expect(explorer.locator('[data-digit]')).toHaveText('1')
    expect(await slider.evaluate(e => e.matches(':focus-visible'))).toBe(true)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    expect(await explorer.evaluate(e => {
      const prose = e.previousElementSibling!.getBoundingClientRect()
      return [...e.querySelectorAll('svg, input, .readout, .controls')].every(child => {
        const rect = child.getBoundingClientRect()
        return rect.left >= prose.left && rect.right <= prose.right
      })
    })).toBe(true)
    expect(await explorer.evaluate(e => e.querySelector('.scale .middle')!.getBoundingClientRect().bottom <= e.getBoundingClientRect().bottom)).toBe(true)
  })
}

test('charges travel from the leads, discharge, and reconnect without duplicates', async ({ page }) => {
  await page.goto('/qni-tutorial-webgpu/')
  const explorer = page.locator('capacitor-bit-explorer')
  const slider = explorer.getByRole('slider')
  const charges = explorer.locator('[data-charges] > g')
  await expect(charges).toHaveCount(10)
  await slider.fill('0')
  await expect.poll(() => charges.evaluateAll(es => es.every(e => e.getAttribute('opacity') === '0'))).toBe(true)
  await slider.fill('100')
  // Immediately after input the empty charges are still at the circuit leads.
  const position = () => charges.first().evaluate(e => {
    const { e: x, f: y } = (e as SVGGElement).transform.baseVal.consolidate()!.matrix
    return Math.hypot(x - 92, y - 128)
  })
  expect(await position()).toBeGreaterThan(1)
  await expect.poll(position).toBeLessThan(0.001)
  await expect.poll(() => charges.evaluateAll(es => es.every(e => e.getAttribute('opacity') === '1'))).toBe(true)
  await explorer.evaluate(e => { const parent = e.parentElement!; const next = e.nextSibling; e.remove(); parent.insertBefore(e, next) })
  await expect(charges).toHaveCount(10)
  await slider.fill('0')
  await expect(explorer).toHaveAttribute('data-bit', '0')
  await expect.poll(() => charges.evaluateAll(es => es.every(e => e.getAttribute('opacity') === '0'))).toBe(true)
})

test('reduced motion settles charges immediately and cancels active animations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/qni-tutorial-webgpu/')
  const explorer = page.locator('capacitor-bit-explorer')
  await explorer.getByRole('slider').fill('100')
  expect(await explorer.locator('[data-charges] > g').evaluateAll(es => es.every(e => e.getAttribute('opacity') === '1'))).toBe(true)
  expect(await explorer.evaluate(e => e.getAnimations({ subtree: true }).length)).toBe(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await explorer.getByRole('slider').fill('0')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(() => explorer.locator('[data-charges] > g').evaluateAll(es => es.every(e => e.getAttribute('opacity') === '0'))).toBe(true)
  expect(await explorer.evaluate(e => e.getAnimations({ subtree: true }).length)).toBe(0)
})

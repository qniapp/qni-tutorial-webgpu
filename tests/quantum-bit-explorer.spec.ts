import { expect, test } from '@playwright/test'
import { mkdir } from 'node:fs/promises'

for (const width of [320, 390, 768, 1280]) {
  test(`spin probabilities, label clearance, and keyboard controls at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/qni-tutorial-webgpu/')
    const explorer = page.locator('quantum-bit-explorer')
    const slider = explorer.getByRole('slider', { name: 'スピンの向き', exact: true })
    await expect(slider).toBeEnabled()
    await expect(slider).toHaveValue('90')
    for (const [angle, zero, one, state] of [
      ['0', '100.0', '0.0', '上向き · 0'],
      ['60', '75.0', '25.0', '重ね合わせ'],
      ['90', '50.0', '50.0', '重ね合わせ'],
      ['180', '0.0', '100.0', '下向き · 1'],
    ]) {
      await slider.fill(angle)
      await expect(explorer.locator('[data-zero]')).toHaveText(zero)
      await expect(explorer.locator('[data-one]')).toHaveText(one)
      await expect(explorer.locator('[data-state]')).toHaveText(state)
      await expect(explorer.locator('[data-spin]')).toHaveAttribute('transform', `rotate(${angle} 170 140)`)
      await expect(slider).toHaveAttribute('aria-valuetext', new RegExp(`0 の割合 ${zero}%、1 の割合 ${one}%`))
      await expect(explorer.locator('output')).toHaveText(await slider.getAttribute('aria-valuetext') ?? '')
      for (const [selector, percentage] of [['[data-zero-bar]', zero], ['[data-one-bar]', one]]) {
        expect(Number(await explorer.locator(selector).getAttribute('width'))).toBeCloseTo(Number(percentage) * 1.2, 5)
      }
      // Screen-space bounds include the entire rotated arrow, not only its tip.
      expect(await explorer.evaluate(e => {
        const arrow = e.querySelector('[data-spin]')!.getBoundingClientRect()
        return ['[data-zero-label]', '[data-one-label]'].every(selector => {
          const label = e.querySelector(selector)!.getBoundingClientRect()
          const dx = Math.max(label.left - arrow.right, arrow.left - label.right, 0)
          const dy = Math.max(label.top - arrow.bottom, arrow.top - label.bottom, 0)
          return Math.hypot(dx, dy) >= 8
        })
      })).toBe(true)
    }
    await slider.focus()
    await page.keyboard.press('Home')
    await expect(slider).toHaveValue('0')
    await page.keyboard.press('ArrowRight')
    await expect(slider).toHaveValue('0.1')
    await page.keyboard.press('End')
    await expect(slider).toHaveValue('180')
    await page.keyboard.press('ArrowLeft')
    await expect(slider).toHaveValue('179.9')
    expect(await slider.evaluate(e => e.matches(':focus-visible'))).toBe(true)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    expect(await explorer.evaluate(e => {
      const prose = e.previousElementSibling!.getBoundingClientRect()
      return [...e.querySelectorAll('svg, input, .controls')].every(child => {
        const rect = child.getBoundingClientRect()
        return rect.left >= prose.left && rect.right <= prose.right
      })
    })).toBe(true)
  })
}

test('reduced motion updates immediately and reconnecting retains a working control', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/qni-tutorial-webgpu/')
  const explorer = page.locator('quantum-bit-explorer')
  await explorer.getByRole('slider').fill('180')
  await expect(explorer.locator('[data-one]')).toHaveText('100.0')
  expect(await explorer.evaluate(e => e.getAnimations({ subtree: true }).length)).toBe(0)
  expect(await explorer.getByRole('slider').evaluate(e => getComputedStyle(e, '::-webkit-slider-thumb').transitionDuration)).toBe('0s')
  await explorer.evaluate(e => { const parent = e.parentElement!; const next = e.nextSibling; e.remove(); parent.insertBefore(e, next) })
  await explorer.getByRole('slider').fill('0')
  await expect(explorer.locator('[data-zero]')).toHaveText('100.0')
})

for (const [width, name] of [[1280, 'pc-1280'], [390, 'mobile-390']] as const) {
  test(`capture actual ${name} screens at 0, 60, and 180 degrees`, async ({ page }) => {
    await mkdir('/tmp/quantum-bit-shots', { recursive: true })
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/qni-tutorial-webgpu/')
    const explorer = page.locator('quantum-bit-explorer')
    await expect(explorer.getByRole('slider')).toBeEnabled()
    await explorer.evaluate(e => e.scrollIntoView({ block: 'center' }))
    for (const angle of ['0', '60', '180']) {
      await explorer.getByRole('slider').fill(angle)
      await page.screenshot({ path: `/tmp/quantum-bit-shots/${name}${angle === '0' ? '' : `-${angle}deg`}.png` })
    }
  })
}

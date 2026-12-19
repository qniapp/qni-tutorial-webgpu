import { createHash } from 'node:crypto'
import { expect, test } from '@playwright/test'

for (const width of [1280, 390, 320]) {
  test(`Qni branding, links and keyboard focus at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/qni-tutorial-webgpu/qpu/')
    const header = page.locator('.site-header')
    const home = header.getByRole('link', { name: 'Qni Tutorial ホーム', exact: true })
    const github = header.getByRole('link', { name: 'GitHub で Qni を見る', exact: true })
    await expect(home).toHaveAttribute('href', '/qni-tutorial-webgpu/')
    await expect(github).toHaveAttribute('href', 'https://github.com/qniapp/qni')
    await expect(header).not.toContainText('実験版')
    await expect(home.locator('.brand-qni')).toHaveText('Qni')
    await expect(home.locator('.brand-tutorial')).toHaveText('TUTORIAL')
    await expect(home.locator('.brand-qni')).toHaveCSS('color', 'rgb(16, 15, 15)')
    await expect(home.locator('.brand-qni')).toHaveCSS('font-weight', '800')
    await expect(home.locator('.brand-tutorial')).toHaveCSS('color', 'rgb(32, 94, 166)')
    await expect(github.locator('svg')).toHaveAttribute('aria-hidden', 'true')
    expect(await github.boundingBox()).toMatchObject({ width: 44, height: 44 })
    const boxes = await Promise.all([home.boundingBox(), github.boundingBox()])
    expect(boxes[0]!.x + boxes[0]!.width).toBeLessThan(boxes[1]!.x)
    for (const link of [home, github]) {
      await link.focus()
      await expect(link).toBeFocused()
      await expect(link).toHaveCSS('outline-style', 'solid')
      await expect(link).toHaveCSS('outline-color', 'rgb(32, 94, 166)')
    }
    await home.focus()
    const langLinks = await header.locator('.lang-switcher a').count()
    for (let i = 0; i <= langLinks; i++) await page.keyboard.press('Tab')
    await expect(github).toBeFocused()
    await github.hover()
    await expect(github).toHaveCSS('color', 'rgb(32, 94, 166)')
    await expect(github).toHaveCSS('background-color', 'rgb(242, 240, 229)')
    await page.mouse.down()
    await expect(github).toHaveCSS('background-color', 'rgb(218, 216, 206)')
    // Release off the link to avoid navigating to GitHub during a local test.
    await page.mouse.move(0, 0)
    await page.mouse.up()
    await home.click()
    await expect(page).toHaveURL(/\/qni-tutorial-webgpu\/$/)
    await expect(page.locator('h1')).toHaveText('はじめに')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    if (width < 768) {
      await page.getByRole('button', { name: '目次を開く', exact: true }).click()
      await expect(page.getByRole('dialog', { name: '目次', exact: true })).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(page.getByRole('button', { name: '目次を開く', exact: true })).toBeFocused()
    }
  })
}

test('favicon is the exact original Qni icon under the deployment base', async ({ page }) => {
  await page.goto('/qni-tutorial-webgpu/')
  const icon = page.locator('link[rel="icon"]')
  await expect(icon).toHaveAttribute('href', '/qni-tutorial-webgpu/qni-favicon.ico')
  await expect(icon).toHaveAttribute('type', 'image/x-icon')
  const response = await page.request.get((await icon.getAttribute('href'))!)
  expect(response.status()).toBe(200)
  expect(response.headers()['content-type']).toContain('image/x-icon')
  expect(createHash('sha256').update(await response.body()).digest('hex')).toBe('f2c4bad949b0ec8860fd84b540c014d8745479889f42f67ecdd8e09b4c114ef9')
})

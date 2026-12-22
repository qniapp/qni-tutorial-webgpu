import { expect, test } from '@playwright/test'

for (const width of [1280, 390]) {
  test(`QPU task comparison fits the prose at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 })
    await page.goto('/qni-tutorial-webgpu/qpu/')
    const table = page.getByRole('table', { name: '量子コンピュータに向かない処理・向く処理' })
    await expect(table.getByRole('row')).toHaveCount(4)
    await expect(table.getByRole('rowheader')).toHaveCount(3)
    await expect(table).not.toContainText('GPU')
    expect(await table.textContent()).not.toContain('\u2014')
    expect(await table.evaluate(el => ({
      before: el.previousElementSibling?.textContent,
      after: el.nextElementSibling?.textContent,
    }))).toEqual({
      before: expect.stringContaining('特定タスク向けアクセラレータとしての量子コンピュータに期待が集まっている'),
      after: expect.stringContaining('特定のタスク向けの設計を'),
    })
    const bounds = await table.boundingBox()
    const prose = await page.locator('.content-with-margin > p').first().boundingBox()
    expect(bounds).not.toBeNull()
    expect(prose).not.toBeNull()
    expect(Math.abs(bounds!.width - prose!.width)).toBeLessThan(1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    expect(await table.locator('tbody th, tbody td').evaluateAll(cells => cells.every(cell => cell.scrollWidth <= cell.clientWidth))).toBe(true)
    await expect(page.locator('img[src$="qpu_gpu_vs_qpu.svg"]')).toHaveAttribute('alt', /専用の開発環境.*CUDA.*OpenACC.*シミュレータ/)
  })
}

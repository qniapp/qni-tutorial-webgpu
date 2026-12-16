import { expect, test } from '@playwright/test'

for (const width of [1280, 390]) {
  test(`quantum circuit review keeps focused answers at ${width}px`, async ({ page }) => {
    await page.route('https://js.withorbit.com/**', route => route.abort())
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/qni-tutorial-webgpu/quantum_circuit/')
    const prompts = page.locator('orbit-prompt')
    await expect(prompts).toHaveCount(6)
    await expect(prompts.nth(0)).toHaveAttribute('question', 'このページで紹介する低水準言語では、何を積み重ねてプログラム全体を記述する?')
    await expect(prompts.nth(0)).toHaveAttribute('answer', 'ビットレベルでの演算')
    await expect(prompts.nth(3)).toHaveAttribute('question', '量子回路で、ワイヤ上の H などの箱は量子ビットに対して何を行う?')
    await expect(prompts.nth(3)).toHaveAttribute('answer', '演算')
    await expect(prompts.nth(3)).toHaveAttribute('question-attachments', 'https://qniapp.github.io/qni-tutorial-webgpu/images/basic_quantum_circuit.png')
    await expect(prompts.nth(4)).toHaveAttribute('cloze', '量子回路のワイヤ 1 本は、{量子ビット 1 つ}に対応する')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  })
}

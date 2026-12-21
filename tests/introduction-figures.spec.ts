import { expect, test } from '@playwright/test'

const figures = [
  ['bit_capacitor.svg', '従来のコンピュータにおける最も単純なビットは、原理的には電磁気学に基づいたコンデンサとして実装できます。現在のコンピュータは、ビットの実装にトランジスタなどの半導体素子を使います。半導体の仕組み自体を説明するには量子力学が必要ですが、計算の原理（ビットの表現や論理演算）は古典物理学（電磁気学）だけで説明できます。コンデンサに溜まった電荷の量に応じて、ビットの値が 0 か 1 に決まります。'],
  ['bit_quantum.svg', '一方で、量子コンピューターは原子や電子、光子の量子的な状態をビットとして使えます。量子のビットは 0 か 1 のどちらか一方だけではありません。たとえば電子スピンの向きを変えると、0 多め・1 少なめやちょうど半々など、さまざまな割合で 0 と 1 が重なり合った「重ね合わせ」の状態をとれます。'],
  ['search_linear.svg', '1 枚ずつ順に見ると、目当てのカードがいちばん後ろにあった場合（最悪の場合）は、100 万枚すべてを見なければなりません。'],
  ['search_quantum.svg', '一方、量子探索アルゴリズムなら、目当てのカードがどこにあっても、正解かどうかの判定を 1,000 回ほど繰り返すと、高い確率で見つかります。このように、量子探索アルゴリズムは巨大なリストの中から特定のアイテムを効率的に探索できます。'],
  ['public_key_crypto.svg', 'というのも、インターネット・セキュリティの最も一般的な方式である公開鍵暗号は、特定の数学問題 (長さ数百桁の数の因数分解など) を事実上解くことが不可能であることに依存しているためです。'],
  ['factoring_time.svg', '量子アルゴリズムは最もよく知られた古典的なアルゴリズムよりも桁違いに速くこのタスクを実行できるため、十分な規模の誤り耐性量子コンピュータ計算中に生じるエラーをリアルタイムで検出し、訂正しながら動作する量子コンピュータ。現在の実機はまだこの段階には達していません。が実現すれば、現在広く普及している公開鍵暗号を破れます。'],
]

for (const width of [390, 640, 768, 1280]) {
  test(`introduction figures follow their explanations within the prose column at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/qni-tutorial-webgpu/')
    const rendered = page.locator('.content-with-margin > figure, .content-with-margin > capacitor-bit-explorer, .content-with-margin > quantum-bit-explorer')
    await expect(rendered).toHaveCount(figures.length)
    let bottom = 0
    for (const [index, [file, explanation]] of figures.entries()) {
      const figure = rendered.nth(index)
      await expect(figure).not.toHaveClass(/figure-wide/)
      if (file === 'bit_capacitor.svg') {
        await expect(figure).toHaveAttribute('data-original-image', 'true')
        await expect(figure.locator('svg')).toHaveAttribute('aria-label', /上下の極板にたまる負と正の電荷/)
        await expect(figure.getByRole('slider', { name: '電荷量' })).toBeVisible()
      } else if (file === 'bit_quantum.svg') {
        await expect(figure).toHaveAttribute('data-original-image', 'true')
        await expect(figure.locator('svg')).toHaveAttribute('aria-label', /電子スピンの向き/)
        await expect(figure.getByRole('slider', { name: 'スピンの向き' })).toBeVisible()
      } else {
        const image = figure.locator('img')
        await expect(image).toHaveAttribute('src', `/qni-tutorial-webgpu/images/${file}`)
        await expect(image).toHaveAttribute('alt', /\S/)
        await expect.poll(() => image.evaluate(e => (e as HTMLImageElement).complete && (e as HTMLImageElement).naturalWidth > 0)).toBe(true)
      }
      const geometry = await figure.evaluate(e => {
        const paragraph = e.previousElementSibling!
        const f = e.getBoundingClientRect(), p = paragraph.getBoundingClientRect()
        return { tag: paragraph.localName, text: paragraph.textContent!.trim().replace(/\s+/g, ' '), left: f.left, right: f.right, width: f.width, top: f.top, bottom: f.bottom, proseLeft: p.left, proseRight: p.right, proseWidth: p.width }
      })
      expect(geometry.tag).toBe('p')
      expect(geometry.text.endsWith(explanation)).toBe(true)
      expect(geometry.left).toBeCloseTo(geometry.proseLeft, 0)
      expect(geometry.right).toBeCloseTo(geometry.proseRight, 0)
      expect(geometry.width).toBeCloseTo(geometry.proseWidth, 0)
      // The sidebar appears at 768px, temporarily narrowing the shared prose column.
      if (width === 390) expect(geometry.width).toBe(358)
      if (width === 1280) expect(geometry.width).toBe(560)
      expect(geometry.top).toBeGreaterThan(bottom)
      bottom = geometry.bottom
    }
    await expect(page.locator('img[src$="public_key_crypto.svg"]')).toHaveAttribute('alt', /617 桁の数 \(RSA-2048\)/)
    expect(await page.locator('main').textContent()).not.toMatch(/300\s*桁/)
    expect(await page.locator('main img').evaluateAll(es => es.map(e => e.getAttribute('alt')).join(' '))).not.toMatch(/300\s*桁/)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  })
}

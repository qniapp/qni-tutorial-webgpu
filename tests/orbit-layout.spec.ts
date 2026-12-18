import { expect, test } from '@playwright/test'
import { readdirSync, readFileSync } from 'node:fs'

test('Introduction quiz has a plain heading and blue instruction note', async ({ page }) => {
  await page.route('https://js.withorbit.com/**', route => route.abort())
  await page.goto('/qni-tutorial-webgpu/')
  const review = page.locator('orbit-reviewarea')
  await expect(page.getByRole('heading', { name: 'クイズ', exact: true })).toBeVisible()
  await expect(page.locator('.tutorial-note p')).toHaveCount(1)
  await expect(page.locator('.tutorial-note p').first()).toHaveText(
    'Show Answer で答えを表示し、思い出せたら Remembered、忘れていたら Forgotten を選びます。Skip でその問題を飛ばせます。',
  )
  const style = await review.evaluate(el => ({
    border: getComputedStyle(el).borderTopWidth,
    background: getComputedStyle(el).backgroundColor,
    before: getComputedStyle(el, '::before').content,
    after: getComputedStyle(el, '::after').content,
  }))
  expect(style).toEqual({ border: '0px', background: 'rgba(0, 0, 0, 0)', before: 'none', after: 'none' })
  await expect(review.locator('orbit-prompt')).toHaveCount(10)
  await page.goto('/qni-tutorial-webgpu/qpu/')
  expect(await page.locator('orbit-reviewarea').evaluate(el => getComputedStyle(el, '::after').content))
    .not.toContain('Orbit の画面は英語のみ')
})

for (const width of [390, 639, 640, 767, 768, 1280, 1920]) {
  test(`Orbit review matches the prose column at ${width}px`, async ({ page }) => {
    const proseLeft = width >= 768
      ? 256 + Math.max(0, (width - 256 - 1120) / 2) + 24
      : width <= 640 ? 16 : 24
    // The host owns the column width, even when the third-party embed is offline.
    await page.route('https://js.withorbit.com/**', route => route.abort())
    await page.setViewportSize({ width, height: 900 })
    for (const slug of ['h_gate', 'superposition', 'cpu_vs_qpu_operations']) {
      await page.goto(`/qni-tutorial-webgpu/${slug}/`)
      const prose = await page.locator('.content-with-margin > p').last().boundingBox()
      const review = await page.locator('orbit-reviewarea').boundingBox()
      expect(prose, slug).not.toBeNull()
      expect(review, slug).not.toBeNull()
      expect(prose!.width, slug).toBeGreaterThan(0)
      expect(review!.x, slug).toBeCloseTo(prose!.x, 1)
      expect(review!.width, slug).toBeCloseTo(prose!.width, 1)
      expect(prose!.x, slug).toBe(proseLeft)
    }
    // Keep the independently sized figures left-aligned with that same column.
    await page.goto('/qni-tutorial-webgpu/h_gate/')
    const figure = await page.locator('.content-with-margin > figure').first().boundingBox()
    expect(figure).not.toBeNull()
    expect(figure!.x).toBe(proseLeft)
  })
}

const quizPages = readdirSync('src/pages').filter(file =>
  file.endsWith('.astro') && readFileSync(`src/pages/${file}`, 'utf8').includes('<orbit-reviewarea'),
)

for (const width of [390, 1280]) {
  test(`Every quiz is plain with a semantic heading at ${width}px`, async ({ page }) => {
    await page.route('https://js.withorbit.com/**', route => route.abort())
    await page.setViewportSize({ width, height: 900 })
    for (const file of quizPages) {
      const slug = file === 'index.astro' ? '' : file.replace('.astro', '/')
      await page.goto(`/qni-tutorial-webgpu/${slug}`)
      const reviews = page.locator('orbit-reviewarea')
      await expect(reviews).toHaveCount(file === 'what_qpu_do_faster.astro' ? 3 : 1)
      for (const review of await reviews.all()) {
        const heading = review.locator('xpath=preceding-sibling::*[self::h2 or self::h3][1]')
        await expect(heading, file).toHaveText('クイズ')
        expect(await heading.evaluate(el => el.localName), file)
          .toBe(file === 'what_qpu_do_faster.astro' || file === 'quantum_circuit.astro' ? 'h3' : 'h2')
        expect(await review.evaluate(el => {
          const style = getComputedStyle(el)
          return [style.borderWidth, style.backgroundColor, style.padding, style.marginBlockStart, style.marginBlockEnd, style.marginLeft,
            getComputedStyle(el, '::before').content, getComputedStyle(el, '::after').content]
        }), file).toEqual(['0px', 'rgba(0, 0, 0, 0)', '0px', '32px', '32px', '0px', 'none', 'none'])
      }
      await expect(page.getByRole('heading', { name: '確認クイズ', exact: true })).toHaveCount(0)
      if (file !== 'index.astro') expect(await page.locator('main').innerText(), file).not.toContain('Show Answer')
      expect(await page.evaluate(() => document.documentElement.scrollWidth), file).toBeLessThanOrEqual(width)
    }
  })
}

for (const width of [390, 639, 640, 767, 768, 1280]) {
  test(`Blue notes fit the prose column at ${width}px`, async ({ page }) => {
    await page.route('https://js.withorbit.com/**', route => route.abort())
    await page.setViewportSize({ width, height: 900 })
    for (const slug of ['', 'what_qpu_do_faster/']) {
      await page.goto(`/qni-tutorial-webgpu/${slug}`)
      const note = page.locator('.tutorial-note')
      const prose = await page.locator('.content-with-margin > p').first().boundingBox()
      const box = await note.boundingBox()
      expect(box!.x).toBeCloseTo(prose!.x, 1)
      expect(box!.width).toBeCloseTo(prose!.width, 1)
      expect(await note.evaluate(el => {
        const style = getComputedStyle(el)
        return [style.borderLeftWidth, style.borderLeftColor, style.backgroundColor, style.padding]
      })).toEqual(['4px', 'rgb(96, 165, 250)', 'rgb(239, 246, 255)', '16px'])
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }
  })
}

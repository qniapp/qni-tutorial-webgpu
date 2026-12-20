import { expect, test } from '@playwright/test'

const BASE = '/qni-tutorial-webgpu'

const QUBIT_PAGES = [
  { slug: 'p_bit', enTitle: 'Probabilistic Bits', zhTitle: '概率比特', hasMath: false },
  { slug: 'superposition', enTitle: 'Superposition', zhTitle: '叠加态', hasMath: true },
  { slug: 'qubit', enTitle: 'Qubits', zhTitle: '量子比特', hasMath: true },
  { slug: 'phase', enTitle: 'Phase', zhTitle: '相位', hasMath: true },
  { slug: 'circle_notation', enTitle: 'State Vector Notation', zhTitle: '状态向量表示', hasMath: true },
] as const

function pageUrl(locale: 'ja' | 'en' | 'zh-cn', slug: string): string {
  const prefix = locale === 'ja' ? '' : `/${locale}`
  return `${BASE}${prefix}/${slug}/`
}

for (const width of [1280, 390, 320]) {
  test(`EN and ZH-CN Qubit chapter pages render without overflow, broken images, or math errors at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('https://js.withorbit.com/**', route => route.abort())

    for (const locale of ['en', 'zh-cn'] as const) {
      for (const entry of QUBIT_PAGES) {
        const url = pageUrl(locale, entry.slug)
        await page.goto(url, { waitUntil: 'load' })
        await expect(page.locator('html')).toHaveAttribute('lang', locale === 'en' ? 'en' : 'zh-CN')
        await expect(page.locator('main h1')).toHaveText(locale === 'en' ? entry.enTitle : entry.zhTitle)

        if (entry.hasMath) {
          await page.waitForFunction(() => document.documentElement.dataset.mathjax === 'ready')
          await expect(page.locator('mjx-merror')).toHaveCount(0)
        }

        const brokenImages = await page.locator('main img').evaluateAll(imgs =>
          imgs
            .map(img => img as HTMLImageElement)
            .filter(img => !img.complete || img.naturalWidth === 0)
            .map(img => img.getAttribute('src')),
        )
        expect(brokenImages, `${url} broken images`).toEqual([])

        const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
        expect(scrollWidth, `${url} scrollWidth at ${width}px`).toBeLessThanOrEqual(width)
      }
    }
  })
}

test('Qubit chapter language switcher, prev/next links, and localized qubit-circle labels work', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.route('https://js.withorbit.com/**', route => route.abort())

  // JA p_bit -> EN p_bit -> ZH-CN p_bit
  await page.goto(pageUrl('ja', 'p_bit'), { waitUntil: 'load' })
  await expect(page.locator('head link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /\/en\/p_bit\/$/)
  await expect(page.locator('head link[rel="alternate"][hreflang="zh-Hans"]')).toHaveAttribute('href', /\/zh-cn\/p_bit\/$/)

  await page.locator('.lang-switcher a[lang="en"]').click()
  await expect(page).toHaveURL(/\/en\/p_bit\/$/)
  await expect(page.locator('.page-footer-prev')).toHaveAttribute('href', `${BASE}/en/qni_intro/`)
  await expect(page.locator('.page-footer-next')).toHaveAttribute('href', `${BASE}/en/superposition/`)

  // EN circle_notation: localized qubit-circle tooltip & aria-label
  await page.goto(pageUrl('en', 'circle_notation'), { waitUntil: 'load' })
  const enCircle = page.locator('qubit-circle').first()
  await expect(enCircle).toHaveAttribute('aria-label', /Amplitude .*Probability .*Phase /)
  const enTip = await enCircle.evaluate((el: any) => el.tooltipText())
  expect(enTip).toContain('Amplitude:')
  expect(enTip).toContain('Probability:')
  expect(enTip).toContain('Phase:')

  // ZH-CN circle_notation: localized qubit-circle tooltip & aria-label
  await page.goto(pageUrl('zh-cn', 'circle_notation'), { waitUntil: 'load' })
  const zhCircle = page.locator('qubit-circle').first()
  await expect(zhCircle).toHaveAttribute('aria-label', /振幅 .*概率 .*相位 /)
  const zhTip = await zhCircle.evaluate((el: any) => el.tooltipText())
  expect(zhTip).toContain('振幅:')
  expect(zhTip).toContain('概率:')
  expect(zhTip).toContain('相位:')
})

import { expect, test } from '@playwright/test'

const BASE = '/qni-tutorial-webgpu'

const QPU_OPS_1_PAGES = [
  { slug: 'cpu_vs_qpu_operations', enTitle: 'CPU vs. QPU Operations', zhTitle: '与 CPU 指令的区别', hasMath: false },
  { slug: 'x_gate', enTitle: 'X Gate (Quantum NOT)', zhTitle: 'X 门（量子 NOT）', hasMath: true },
  { slug: 'h_gate', enTitle: 'H Gate', zhTitle: 'H 门', hasMath: true },
  { slug: 'phase_gate', enTitle: 'PHASE Gate', zhTitle: 'PHASE 门', hasMath: true },
  { slug: 'write_operation', enTitle: 'WRITE Operation', zhTitle: 'WRITE 指令', hasMath: true },
  { slug: 'measurement_operation', enTitle: 'MEASUREMENT Operation', zhTitle: 'MEASUREMENT 指令', hasMath: true },
  { slug: 'no_cloning_theorem', enTitle: 'CLONE Operation!?', zhTitle: 'CLONE 指令！？', hasMath: true },
  { slug: 'gate_combination', enTitle: 'Combining Gates', zhTitle: '组合门', hasMath: true },
] as const

function pageUrl(locale: 'ja' | 'en' | 'zh-cn', slug: string): string {
  const prefix = locale === 'ja' ? '' : `/${locale}`
  return `${BASE}${prefix}/${slug}/`
}

for (const width of [1280, 390, 320]) {
  test(`EN and ZH-CN QPU Operations 1 pages render without overflow, broken images, or math errors at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('https://js.withorbit.com/**', route => route.abort())

    for (const locale of ['en', 'zh-cn'] as const) {
      for (const entry of QPU_OPS_1_PAGES) {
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

test('QPU Operations 1 language switcher, hreflang, and prev/next navigation work', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.route('https://js.withorbit.com/**', route => route.abort())

  await page.goto(pageUrl('ja', 'cpu_vs_qpu_operations'), { waitUntil: 'load' })
  await expect(page.locator('head link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /\/en\/cpu_vs_qpu_operations\/$/)
  await expect(page.locator('head link[rel="alternate"][hreflang="zh-Hans"]')).toHaveAttribute('href', /\/zh-cn\/cpu_vs_qpu_operations\/$/)

  await page.locator('.lang-switcher a[lang="en"]').click()
  await expect(page).toHaveURL(/\/en\/cpu_vs_qpu_operations\/$/)
  await expect(page.locator('.page-footer-prev')).toHaveAttribute('href', `${BASE}/en/circle_notation/`)
  await expect(page.locator('.page-footer-next')).toHaveAttribute('href', `${BASE}/en/x_gate/`)

  await page.locator('.lang-switcher a[lang="zh-CN"]').click()
  await expect(page).toHaveURL(/\/zh-cn\/cpu_vs_qpu_operations\/$/)
  await expect(page.locator('.page-footer-prev')).toHaveAttribute('href', `${BASE}/zh-cn/circle_notation/`)
  await expect(page.locator('.page-footer-next')).toHaveAttribute('href', `${BASE}/zh-cn/x_gate/`)

  await page.goto(pageUrl('en', 'gate_combination'), { waitUntil: 'load' })
  await expect(page.locator('.page-footer-prev')).toHaveAttribute('href', `${BASE}/en/no_cloning_theorem/`)
  await expect(page.locator('.page-footer-next')).toHaveAttribute('href', `${BASE}/en/amplitude_probability/`)
})

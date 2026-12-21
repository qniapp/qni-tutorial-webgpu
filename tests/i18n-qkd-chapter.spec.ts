import { expect, test } from '@playwright/test'

const BASE = '/qni-tutorial-webgpu'

const QKD_PAGES = [
  { slug: 'quantum_key_distribution', enTitle: 'Quantum Key Distribution', zhTitle: '量子密钥分发', hasMath: false },
  { slug: 'bb84_protocol', enTitle: 'BB84 Protocol', zhTitle: 'BB84 协议', hasMath: true },
  { slug: 'bb84_circuit', enTitle: 'BB84 Circuit', zhTitle: 'BB84 电路', hasMath: true },
] as const

function pageUrl(locale: 'ja' | 'en' | 'zh-cn', slug: string): string {
  const prefix = locale === 'ja' ? '' : `/${locale}`
  return `${BASE}${prefix}/${slug}/`
}

for (const width of [1280, 390, 320]) {
  test(`EN and ZH-CN QKD pages render without overflow, broken images, or math errors at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('https://js.withorbit.com/**', route => route.abort())

    for (const locale of ['en', 'zh-cn'] as const) {
      for (const entry of QKD_PAGES) {
        const url = pageUrl(locale, entry.slug)
        await page.goto(url, { waitUntil: 'load' })
        await expect(page.locator('html')).toHaveAttribute('lang', locale === 'en' ? 'en' : 'zh-CN')
        await expect(page.locator('main h1')).toHaveText(locale === 'en' ? entry.enTitle : entry.zhTitle)

        if (entry.hasMath) {
          await page.waitForFunction(() => document.documentElement.dataset.mathjax === 'ready')
          await expect(page.locator('mjx-merror')).toHaveCount(0)
        }

        const brokenImages = await page.evaluate(() =>
          Array.from(document.querySelectorAll<HTMLImageElement>('main img'))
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

test('BB84 interactive lab toggles Eve and simulates 1,000 bits', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.route('https://js.withorbit.com/**', route => route.abort())

  await page.goto(pageUrl('ja', 'bb84_protocol'), { waitUntil: 'load' })
  const lab = page.locator('bb84-lab')
  await expect(lab.locator('[data-error]')).toContainText('0 / 5 (0.0%)')
  await expect(lab.locator('[data-verdict]')).toContainText('盗聴なし')

  await lab.locator('[data-eve="on"]').click()
  await expect(lab.locator('[data-verdict]')).toContainText('盗聴検出')

  await lab.locator('[data-run="1000"]').click()
  await expect(lab.locator('[data-sifted]')).toContainText('/ 1000')
  await expect(lab.locator('[data-sample-note]')).toBeVisible()
})

test('QKD chapter language switcher, hreflang, and prev/next navigation work', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.route('https://js.withorbit.com/**', route => route.abort())

  await page.goto(pageUrl('ja', 'quantum_key_distribution'), { waitUntil: 'load' })
  await expect(page.locator('head link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /\/en\/quantum_key_distribution\/$/)
  await expect(page.locator('head link[rel="alternate"][hreflang="zh-Hans"]')).toHaveAttribute('href', /\/zh-cn\/quantum_key_distribution\/$/)

  await page.locator('.lang-switcher a[lang="en"]').click()
  await expect(page).toHaveURL(/\/en\/quantum_key_distribution\/$/)
  await expect(page.locator('.page-footer-prev')).toHaveAttribute('href', `${BASE}/en/uncertainty_principle/`)
  await expect(page.locator('.page-footer-next')).toHaveAttribute('href', `${BASE}/en/bb84_protocol/`)

  await page.locator('.lang-switcher a[lang="zh-CN"]').click()
  await expect(page).toHaveURL(/\/zh-cn\/quantum_key_distribution\/$/)
  await expect(page.locator('.page-footer-prev')).toHaveAttribute('href', `${BASE}/zh-cn/uncertainty_principle/`)
  await expect(page.locator('.page-footer-next')).toHaveAttribute('href', `${BASE}/zh-cn/bb84_protocol/`)

  await page.goto(pageUrl('en', 'bb84_circuit'), { waitUntil: 'load' })
  await expect(page.locator('.page-footer-prev')).toHaveAttribute('href', `${BASE}/en/bb84_protocol/`)
  await expect(page.locator('.page-footer-next')).toHaveAttribute('href', `${BASE}/en/multi_qubit_circle_notation/`)
})

test('QKD cards, tables, and figures fit within the prose column and load Orbit script', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.route('https://js.withorbit.com/**', route => route.abort())

  for (const slug of ['quantum_key_distribution', 'bb84_protocol', 'bb84_circuit'] as const) {
    await page.goto(pageUrl('ja', slug), { waitUntil: 'load' })
    await expect(page.locator('script[src*="orbit-web-component.js"]')).toHaveCount(1)
    const proseBox = await page.locator('.content-with-margin > p').first().boundingBox()
    expect(proseBox).not.toBeNull()
    const blocks = page.locator('.compare-grid, .story-figure, .timeline, .encode-figure, .qber-table-wrap, bb84-lab')
    for (const el of await blocks.all()) {
      const box = await el.boundingBox()
      expect(box!.x + box!.width, `${slug} block right edge`).toBeLessThanOrEqual(proseBox!.x + proseBox!.width + 2)
    }
  }
})

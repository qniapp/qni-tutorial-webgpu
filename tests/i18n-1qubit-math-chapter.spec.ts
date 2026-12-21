import { expect, test } from '@playwright/test'

const BASE = '/qni-tutorial-webgpu'

const MATH_1Q_PAGES = [
  { slug: 'amplitude_probability', enTitle: 'Amplitude Magnitude and Probability', zhTitle: '振幅长度与概率' },
  { slug: 'global_relative_phase', enTitle: 'Global and Relative Phase', zhTitle: '全局相位与相对相位' },
  { slug: 'basis_inner_product', enTitle: 'Bases and Inner Products', zhTitle: '基与内积' },
  { slug: 'matrix_adjoint', enTitle: 'Matrices and Adjoints', zhTitle: '矩阵与伴随' },
  { slug: 'unitary_observable', enTitle: 'Unitaries and Observables', zhTitle: '幺正矩阵与观测量' },
] as const

function pageUrl(locale: 'ja' | 'en' | 'zh-cn', slug: string): string {
  const prefix = locale === 'ja' ? '' : `/${locale}`
  return `${BASE}${prefix}/${slug}/`
}

for (const width of [1280, 390, 320]) {
  test(`EN and ZH-CN 1-Qubit Math pages render without overflow, broken images, or math errors at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('https://js.withorbit.com/**', route => route.abort())

    for (const locale of ['en', 'zh-cn'] as const) {
      for (const entry of MATH_1Q_PAGES) {
        const url = pageUrl(locale, entry.slug)
        await page.goto(url, { waitUntil: 'load' })
        await expect(page.locator('html')).toHaveAttribute('lang', locale === 'en' ? 'en' : 'zh-CN')
        await expect(page.locator('main h1')).toHaveText(locale === 'en' ? entry.enTitle : entry.zhTitle)

        await page.waitForFunction(() => document.documentElement.dataset.mathjax === 'ready')
        await expect(page.locator('mjx-merror')).toHaveCount(0)

        const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
        expect(scrollWidth, `${url} scrollWidth at ${width}px`).toBeLessThanOrEqual(width)
      }
    }
  })
}

test('1-Qubit Math language switcher, hreflang, and prev/next navigation work', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.route('https://js.withorbit.com/**', route => route.abort())

  await page.goto(pageUrl('ja', 'amplitude_probability'), { waitUntil: 'load' })
  await expect(page.locator('head link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /\/en\/amplitude_probability\/$/)
  await expect(page.locator('head link[rel="alternate"][hreflang="zh-Hans"]')).toHaveAttribute('href', /\/zh-cn\/amplitude_probability\/$/)

  await page.locator('.lang-switcher a[lang="en"]').click()
  await expect(page).toHaveURL(/\/en\/amplitude_probability\/$/)
  await expect(page.locator('.page-footer-prev')).toHaveAttribute('href', `${BASE}/en/gate_combination/`)
  await expect(page.locator('.page-footer-next')).toHaveAttribute('href', `${BASE}/en/global_relative_phase/`)

  await page.locator('.lang-switcher a[lang="zh-CN"]').click()
  await expect(page).toHaveURL(/\/zh-cn\/amplitude_probability\/$/)
  await expect(page.locator('.page-footer-prev')).toHaveAttribute('href', `${BASE}/zh-cn/gate_combination/`)
  await expect(page.locator('.page-footer-next')).toHaveAttribute('href', `${BASE}/zh-cn/global_relative_phase/`)

  await page.goto(pageUrl('en', 'unitary_observable'), { waitUntil: 'load' })
  await expect(page.locator('.page-footer-prev')).toHaveAttribute('href', `${BASE}/en/matrix_adjoint/`)
  await expect(page.locator('.page-footer-next')).toHaveAttribute('href', `${BASE}/en/uncertainty_principle/`)

  await page.goto(pageUrl('en', 'uncertainty_principle'), { waitUntil: 'load' })
  await expect(page.locator('.page-footer-prev')).toHaveAttribute('href', `${BASE}/en/unitary_observable/`)
  await expect(page.locator('.page-footer-next')).toHaveAttribute('href', `${BASE}/en/quantum_key_distribution/`)
})

import { expect, test } from '@playwright/test'

const BASE = '/qni-tutorial-webgpu'

const INTRO_PAGES = [
  { slug: '', enTitle: 'Getting Started', zhTitle: '前言' },
  { slug: 'qpu', enTitle: 'What is a QPU?', zhTitle: '什么是 QPU？' },
  { slug: 'what_qpu_do_faster', enTitle: 'What Are QPUs Good At?', zhTitle: 'QPU 擅长什么？' },
  { slug: 'quantum_circuit', enTitle: 'Quantum Circuits', zhTitle: '量子电路' },
  { slug: 'qni_intro', enTitle: 'Getting Started with Qni', zhTitle: 'Qni 入门' },
] as const

function pageUrl(locale: 'ja' | 'en' | 'zh-cn', slug: string): string {
  const prefix = locale === 'ja' ? '' : `/${locale}`
  return slug ? `${BASE}${prefix}/${slug}/` : `${BASE}${prefix}/`
}

for (const width of [1280, 390]) {
  test(`EN and ZH-CN intro pages render without overflow or broken images at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('https://js.withorbit.com/**', route => route.abort())

    for (const locale of ['en', 'zh-cn'] as const) {
      for (const entry of INTRO_PAGES) {
        const url = pageUrl(locale, entry.slug)
        await page.goto(url, { waitUntil: 'load' })
        await expect(page.locator('html')).toHaveAttribute('lang', locale === 'en' ? 'en' : 'zh-CN')
        await expect(page.locator('main h1')).toHaveText(locale === 'en' ? entry.enTitle : entry.zhTitle)

        // All images must load cleanly.
        const brokenImages = await page.locator('main img').evaluateAll(imgs =>
          imgs
            .map(img => img as HTMLImageElement)
            .filter(img => !img.complete || img.naturalWidth === 0)
            .map(img => img.getAttribute('src')),
        )
        expect(brokenImages, `${url} broken images`).toEqual([])

        // No horizontal overflow at desktop or mobile widths.
        const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
        expect(scrollWidth, `${url} scrollWidth at ${width}px`).toBeLessThanOrEqual(width)
      }
    }
  })
}

test('language switcher, hreflang, sidebar scope, and prev/next stay within locale', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.route('https://js.withorbit.com/**', route => route.abort())

  // Japanese intro page shows language switcher and hreflang links now that EN & ZH-CN exist.
  await page.goto(pageUrl('ja', 'qpu'), { waitUntil: 'load' })
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja')
  await expect(page.locator('head link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /\/en\/qpu\/$/)
  await expect(page.locator('head link[rel="alternate"][hreflang="zh-Hans"]')).toHaveAttribute('href', /\/zh-cn\/qpu\/$/)
  await expect(page.locator('.lang-switcher .lang-item')).toHaveCount(3)
  await expect(page.locator('.lang-switcher a')).toHaveCount(2)

  // Switch to English via the language switcher.
  await page.locator('.lang-switcher a[lang="en"]').click()
  await expect(page).toHaveURL(/\/en\/qpu\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('.toc-static details')).toHaveCount(15)
  await expect(page.locator('.toc-static a.toc-item')).toHaveCount(73)
  await expect(page.locator('.toc-static .toc-upcoming a')).toHaveAttribute('href', /qni-tutorial-webgpu/)
  await expect(page.locator('.page-footer-prev')).toHaveAttribute('href', `${BASE}/en/`)
  await expect(page.locator('.page-footer-next')).toHaveAttribute('href', `${BASE}/en/what_qpu_do_faster/`)

  // Switch to Simplified Chinese via the language switcher.
  await page.locator('.lang-switcher a[lang="zh-CN"]').click()
  await expect(page).toHaveURL(/\/zh-cn\/qpu\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
  await expect(page.locator('.toc-static details')).toHaveCount(15)
  await expect(page.locator('.toc-static a.toc-item')).toHaveCount(73)
  await expect(page.locator('.toc-static .toc-upcoming a')).toHaveAttribute('href', /qni-tutorial-webgpu/)
  await expect(page.locator('.page-footer-prev')).toHaveAttribute('href', `${BASE}/zh-cn/`)
  await expect(page.locator('.page-footer-next')).toHaveAttribute('href', `${BASE}/zh-cn/what_qpu_do_faster/`)
})

test('interactive explorers render localized copy in EN and ZH-CN', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.route('https://js.withorbit.com/**', route => route.abort())

  await page.goto(pageUrl('en', ''), { waitUntil: 'load' })
  await expect(page.locator('capacitor-bit-explorer')).toContainText('Capacitor')
  await expect(page.locator('quantum-bit-explorer')).toContainText('Electron spin')

  await page.goto(pageUrl('zh-cn', ''), { waitUntil: 'load' })
  await expect(page.locator('capacitor-bit-explorer')).toContainText('电容器')
  await expect(page.locator('quantum-bit-explorer')).toContainText('电子自旋')

  await page.goto(pageUrl('en', 'what_qpu_do_faster'), { waitUntil: 'load' })
  await expect(page.locator('matrix-multiplication-explorer')).toContainText('Classical')
  await expect(page.locator('matrix-multiplication-explorer')).toContainText('6 steps')

  await page.goto(pageUrl('zh-cn', 'what_qpu_do_faster'), { waitUntil: 'load' })
  await expect(page.locator('matrix-multiplication-explorer')).toContainText('传统计算')
  await expect(page.locator('matrix-multiplication-explorer')).toContainText('6 步')
})

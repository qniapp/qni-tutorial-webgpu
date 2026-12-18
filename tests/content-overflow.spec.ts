import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'

const indexHtml = readFileSync(join(process.cwd(), 'dist/index.html'), 'utf8')
const navHtml = indexHtml.match(/<nav class="toc toc-static"[\s\S]*?<\/nav>/)?.[0] ?? ''
const allSlugs = [...navHtml.matchAll(/<a\b[^>]*\bdata-slug="([^"]*)"/g)].map(m => m[1])
const chunkCount = 8
const chunkSize = Math.ceil(allSlugs.length / chunkCount)

for (let chunk = 0; chunk < chunkCount; chunk++) {
  const slugs = allSlugs.slice(chunk * chunkSize, (chunk + 1) * chunkSize)
  test(`ported pages have no inner content scrollbars at 390px and 1440px (chunk ${chunk + 1}/${chunkCount})`, { tag: '@heavy' }, async ({ page }) => {
    test.setTimeout(180_000)
    const failures: object[] = []
    for (const slug of slugs) {
      await page.setViewportSize({ width: 390, height: 1100 })
      await page.goto(`/qni-tutorial-webgpu/${slug ? `${slug}/` : ''}`, { waitUntil: 'domcontentloaded' })
      if (await page.locator('#MathJax-script').count()) {
        await page.locator('html[data-mathjax="ready"]').waitFor({ state: 'attached' })
      }
      await page.evaluate(() => document.fonts.ready)
      for (const width of [390, 1440]) {
        if (width !== 390) await page.setViewportSize({ width, height: 1100 })
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
        const scrollbars = await page.locator('.content-with-margin').evaluate(root => {
          const bad: object[] = []
          const visit = (parent: Element | ShadowRoot) => {
            for (const element of parent.children) {
              const style = getComputedStyle(element)
              const rect = element.getBoundingClientRect()
              const horizontal = element.scrollWidth > element.clientWidth && ['auto', 'scroll'].includes(style.overflowX)
              const vertical = element.scrollHeight > element.clientHeight && ['auto', 'scroll'].includes(style.overflowY)
              if (rect.width && rect.height && style.visibility !== 'hidden' && element.clientWidth && element.clientHeight && (horizontal || vertical)) {
                bad.push({ tag: element.localName, classes: element.getAttribute('class'), horizontal, vertical })
              }
              visit(element)
              if (element.shadowRoot) visit(element.shadowRoot)
            }
          }
          visit(root)
          return bad
        })
        if (scrollbars.length) failures.push({ slug, width, scrollbars })
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${slug}@${width}`).toBe(true)
      }
    }
    expect(failures).toEqual([])
  })
}

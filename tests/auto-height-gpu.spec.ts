import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'
import pages from './fixtures/auto-height-pages.json' with { type: 'json' }

// Only pages that actually embed a circuit need the real GPU runner. Reading
// the built HTML keeps this list in sync with the site without a browser.
const distDir = join(process.cwd(), 'dist')
const circuitPages = pages.filter(slug => {
  const html = readFileSync(slug === 'index' ? join(distDir, 'index.html') : join(distDir, slug, 'index.html'), 'utf8')
  return html.includes('<qni-webgpu-circuit')
})

// Sharding distributes whole tests, so split the long serial walk into chunks.
const chunkCount = 6
const chunkSize = Math.ceil(circuitPages.length / chunkCount)

for (const width of [390, 1440]) {
  for (let chunk = 0; chunk < chunkCount; chunk++) {
    const slugs = circuitPages.slice(chunk * chunkSize, (chunk + 1) * chunkSize)
    test(`circuit pages use the real runner preferred height at ${width}px (chunk ${chunk + 1}/${chunkCount})`, { tag: '@heavy' }, async ({ page }) => {
      test.setTimeout(300_000)
      await page.goto('/qni-tutorial-webgpu/')
      const adapter = await page.evaluate(async () => {
        const gpu = (navigator as Navigator & { gpu?: { requestAdapter(): Promise<unknown> } }).gpu
        return !!(gpu && await gpu.requestAdapter())
      })
      test.skip(!adapter, 'WebGPU adapter unavailable; startup geometry is covered separately')
      await page.setViewportSize({ width, height: 1000 })
      // Keep the production module and GPU path; expose only layout metadata to the test.
      await page.route('**/qni-embed.mjs', async route => {
        const response = await route.fetch()
        const body = (await response.text()).replace('export async function startEmbed(', 'async function startOriginalEmbed(')
          + '\nexport async function startEmbed(canvas, circuit, settings) { const runner = await startOriginalEmbed(canvas, circuit, settings); canvas.preferredHeightForTest = width => runner.preferredHeight(width); return runner; }\n'
        await route.fulfill({ response, body })
      })
      const failures: unknown[] = []
      for (const slug of slugs) {
        await page.goto(`/qni-tutorial-webgpu/${slug === 'index' ? '' : `${slug}/`}`)
        await page.waitForFunction(() => [...document.querySelectorAll('qni-webgpu-circuit')]
          .every(element => element.getAttribute('data-state') === 'running'), null, { timeout: 60_000 })
        await page.waitForTimeout(300)
        const sizes = await page.locator('qni-webgpu-circuit').evaluateAll(elements => elements.map(element => {
          const canvas = element.shadowRoot!.querySelector('canvas') as HTMLCanvasElement & { preferredHeightForTest(width: number): number }
          const rect = canvas.getBoundingClientRect()
          const preferred = canvas.preferredHeightForTest(rect.width)
          return { height: rect.height, preferred, hostHeight: element.getBoundingClientRect().height,
            estimated: parseFloat((element as HTMLElement).style.getPropertyValue('--_qni-auto-height')),
            overflow: rect.right > innerWidth + 1 || rect.left < -1 }
        }))
        for (const size of sizes) if (size.overflow || Math.abs(size.height - size.preferred) > 1
          || Math.abs(size.hostHeight - size.preferred - 48) > 1) failures.push({ slug, ...size })
      }
      expect(failures).toEqual([])
    })
  }
}

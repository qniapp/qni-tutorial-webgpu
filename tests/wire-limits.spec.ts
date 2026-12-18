import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'
import limits from './fixtures/original-wire-limits.json' with { type: 'json' }

const distDir = join(process.cwd(), 'dist')

function readMaxWireCounts(slug: string): (string | null)[] {
  const htmlPath = slug === 'index' ? join(distDir, 'index.html') : join(distDir, slug, 'index.html')
  const html = readFileSync(htmlPath, 'utf8')
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? html
  return [...main.matchAll(/<qni-webgpu-circuit\b((?:"[^"]*"|'[^']*'|[^>"'])*)>/g)].map(([, attrs]) => {
    const match = attrs.match(/\bmax-wire-count="([^"]*)"/)
    return match ? match[1] : null
  })
}

test('all pages preserve original max-wire-count values', () => {
  for (const [slug, values] of Object.entries(limits)) {
    expect(readMaxWireCounts(slug), slug).toEqual(values.map(String))
  }
})

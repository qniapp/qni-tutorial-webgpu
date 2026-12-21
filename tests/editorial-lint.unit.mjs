import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const PAGES_DIR = join(process.cwd(), 'src/pages')

// Every localized page (EN / ZH-CN), its JA counterpart, plus all newly added QCCS pages
// are subject to the strict editorial lint rules. Legacy unported-yet-to-be-polished JA pages
// are automatically opted in as soon as they are localized into EN/ZH-CN.
const EXTRA_ENFORCED_JA = [
  'deutsch_algorithm.astro',
  'deutsch_jozsa_algorithm.astro',
  'simons_algorithm.astro',
  'decoherence.astro',
  'bit_flip_code.astro',
  'phase_flip_code.astro',
  'uncompute.astro',
  'bell_inequality_e91.astro',
  'complexity_classes.astro',
]

function collectEnforcedPages() {
  const pages = []
  const enFiles = readdirSync(join(PAGES_DIR, 'en')).filter(f => f.endsWith('.astro'))
  const zhFiles = readdirSync(join(PAGES_DIR, 'zh-cn')).filter(f => f.endsWith('.astro'))

  const jaSet = new Set([...enFiles, ...zhFiles, ...EXTRA_ENFORCED_JA])
  for (const f of [...jaSet].sort()) {
    const p = join(PAGES_DIR, f)
    if (existsSync(p)) pages.push({ rel: f, locale: 'ja', path: p })
  }
  for (const f of enFiles.sort()) {
    pages.push({ rel: `en/${f}`, locale: 'en', path: join(PAGES_DIR, 'en', f) })
  }
  for (const f of zhFiles.sort()) {
    pages.push({ rel: `zh-cn/${f}`, locale: 'zh-cn', path: join(PAGES_DIR, 'zh-cn', f) })
  }
  return pages
}

function stripToPlainText(html) {
  return html
    .replace(/<Sidenote[\s\S]*?<\/Sidenote>/g, '')
    .replace(/\{String\.raw`([\s\S]*?)`\}/g, '$1')
    .replace(/<Ket\s+label="([^"]+)"\s*\/>/g, '|$1⟩')
    .replace(/<[^>]+>/g, '')
    .replace(/\\\([\s\S]*?\\\)/g, 'X')
    .replace(/\s+/g, ' ')
    .trim()
}

function countSentences(text, locale) {
  const withoutQuotes = text
    .replace(/「[^」]*」/g, '')
    .replace(/“[^”]*”/g, '')
    .replace(/"[^"]*"/g, '')
  if (locale === 'en') {
    const cleaned = withoutQuotes.replace(/\bvs\./gi, 'vs').replace(/\d\.\d/g, '0')
    return cleaned.split(/[.!?]+(?:\s|$)/).filter(s => s.trim().length > 0).length
  }
  return withoutQuotes.split(/[。！？?!]+/).filter(s => s.trim().length > 0).length
}

test('all enforced tutorial pages have a concise 1-2 sentence opening intro followed immediately by <h2>', () => {
  const failures = []
  for (const page of collectEnforcedPages()) {
    const src = readFileSync(page.path, 'utf8')
    const afterLayout = src.split(/<TutorialLayout[^>]*>/)[1]
    if (!afterLayout) {
      failures.push(`${page.rel}: missing <TutorialLayout>`)
      continue
    }
    if (!/<h2\b/.test(afterLayout)) {
      failures.push(`${page.rel}: missing <h2> heading after opening intro`)
      continue
    }
    const beforeH2 = afterLayout.split(/<h2\b/)[0]
    const pMatch = beforeH2.match(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/)
    if (!pMatch) {
      failures.push(`${page.rel}: missing opening <p> intro before first <h2>`)
      continue
    }
    const remainder = beforeH2
      .replace(/<p(?:\s[^>]*)?>[\s\S]*?<\/p>/, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .trim()
    if (remainder.length > 0) {
      failures.push(`${page.rel}: opening intro must be followed immediately by <h2> (extra content before first <h2>: "${remainder.slice(0, 60).replace(/\s+/g, ' ')}")`)
    }
    const plain = stripToPlainText(pMatch[1])
    const sents = countSentences(plain, page.locale)
    const maxChars = page.locale === 'en' ? 280 : 155
    if (sents > 2) {
      failures.push(`${page.rel}: intro has ${sents} sentences (max 2): "${plain}"`)
    }
    if (plain.length > maxChars) {
      failures.push(`${page.rel}: intro is ${plain.length} chars (max ${maxChars}): "${plain}"`)
    }
  }
  assert.deepEqual(failures, [], `Editorial intro violations:\n${failures.join('\n')}`)
})

const MIN_ORBIT_PROMPTS = 4

test('all enforced tutorial pages include a rich Orbit quiz (>= 4 prompts) with semantic heading and script', () => {
  const failures = []
  for (const page of collectEnforcedPages()) {
    const src = readFileSync(page.path, 'utf8')
    const expectedHeading =
      page.locale === 'en' ? /<h[23][^>]*>\s*Quiz\s*<\/h[23]>/ :
      page.locale === 'zh-cn' ? /<h[23][^>]*>\s*测验\s*<\/h[23]>/ :
      /<h[23][^>]*>\s*クイズ\s*<\/h[23]>/

    if (!src.includes('<orbit-reviewarea')) {
      failures.push(`${page.rel}: missing <orbit-reviewarea>`)
    }
    if (!src.includes('orbit-web-component.js')) {
      failures.push(`${page.rel}: missing orbit-web-component.js <script>`)
    }
    if (!expectedHeading.test(src)) {
      failures.push(`${page.rel}: missing semantic quiz <h2> heading`)
    }
    const prompts = [...src.matchAll(/<orbit-prompt\b([\s\S]*?)(?:\/>|>\s*<\/orbit-prompt>)/g)]
    if (prompts.length < MIN_ORBIT_PROMPTS) {
      failures.push(`${page.rel}: has ${prompts.length} <orbit-prompt> items (min ${MIN_ORBIT_PROMPTS})`)
    }
    for (let i = 0; i < prompts.length; i++) {
      const attrs = prompts[i][1]
      const hasQA = /\bquestion=/.test(attrs) && /\banswer=/.test(attrs)
      const hasCloze = /\bcloze=/.test(attrs)
      if (!hasQA && !hasCloze) {
        failures.push(`${page.rel}: <orbit-prompt> #${i + 1} must have question+answer or cloze`)
      }
    }
  }
  assert.deepEqual(failures, [], `Orbit quiz violations:\n${failures.join('\n')}`)
})

test('no page uses deprecated cols= attribute on <qni-webgpu-circuit>', () => {
  const failures = []
  for (const dir of [PAGES_DIR, join(PAGES_DIR, 'en'), join(PAGES_DIR, 'zh-cn')]) {
    if (!existsSync(dir)) continue
    for (const f of readdirSync(dir).filter(x => x.endsWith('.astro'))) {
      const src = readFileSync(join(dir, f), 'utf8')
      if (/<qni-webgpu-circuit\b[^>]*\bcols=/.test(src)) {
        failures.push(`${join(dir, f)}: uses cols= instead of circuit='{"cols":...}'`)
      }
    }
  }
  assert.deepEqual(failures, [], `Circuit attribute violations:\n${failures.join('\n')}`)
})
